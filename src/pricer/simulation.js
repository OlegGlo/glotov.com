// The Monte Carlo simulation: random price paths, when each one finishes, and the running estimate.
// Everything here is plain arithmetic with no drawing, so a run is fully determined by its seed.

import { callPayoff } from './optionMath';

// Small seeded random number generator (mulberry32), uniform on [0, 1).
export const createRandom = (seed) => {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let mixed = state;
        mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
        mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
};

// Standard normal draws from uniform ones (Box-Muller). Each pair of uniforms gives two normals.
export const createNormal = (random) => {
    let spare = null;
    return () => {
        if (spare !== null) {
            const value = spare;
            spare = null;
            return value;
        }
        const radius = Math.sqrt(-2 * Math.log(1 - random()));
        const angle = 2 * Math.PI * random();
        spare = radius * Math.sin(angle);
        return radius * Math.cos(angle);
    };
};

// Seconds into the run at which path number `index` (from 0) reaches expiry.
// The first path lands after one sweep, then the count of finished paths grows tenfold in equal time.
export const completionTime = (index, { sweepSeconds, runSeconds, pathCount }) =>
    sweepSeconds + runSeconds * Math.log(index + 1) / Math.log(pathCount);

// How many paths have reached expiry after `elapsed` seconds: the inverse of completionTime.
export const completedCount = (elapsed, { sweepSeconds, runSeconds, pathCount }) => {
    const progress = (elapsed - sweepSeconds) / runSeconds;
    if (progress < 0) return 0;
    // The small nudge keeps rounding from holding a path back at the exact moment it lands.
    return Math.min(pathCount, Math.floor(Math.pow(pathCount, progress) + 1e-9));
};

// Simulates one full run under geometric Brownian motion with risk-neutral drift.
// Returns the final price of every path, plus the full price history of the paths that get drawn.
export const simulateRun = (config, seed) => {
    const { spot, rate, volatility, years, pathCount, stepsPerPath, sweepSeconds, maxDrawnPerSecond } = config;
    const normal = createNormal(createRandom(seed));

    const drift = (rate - 0.5 * volatility * volatility) * years;
    const spread = volatility * Math.sqrt(years);
    const stepDrift = drift / stepsPerPath;
    const stepSpread = spread / Math.sqrt(stepsPerPath);

    const finalPrices = new Float64Array(pathCount);
    const drawnPaths = [];
    let lastDrawnAt = -Infinity;

    for (let index = 0; index < pathCount; index += 1) {
        const completesAt = completionTime(index, config);

        if (completesAt - lastDrawnAt >= 1 / maxDrawnPerSecond) {
            // A drawn path is simulated step by step so there is something to draw.
            const prices = new Float32Array(stepsPerPath + 1);
            let logPrice = Math.log(spot);
            prices[0] = spot;
            for (let step = 1; step <= stepsPerPath; step += 1) {
                logPrice += stepDrift + stepSpread * normal();
                prices[step] = Math.exp(logPrice);
            }
            finalPrices[index] = Math.exp(logPrice);
            drawnPaths.push({ index, startsAt: completesAt - sweepSeconds, completesAt, prices });
            lastDrawnAt = completesAt;
        } else {
            // The others jump straight to expiry. The final price has exactly the same distribution.
            finalPrices[index] = spot * Math.exp(drift + spread * normal());
        }
    }

    return { finalPrices, drawnPaths };
};

// Running totals of the payoff and its square over the paths in order,
// so the estimate after any number of paths can be read off without re-adding.
export const cumulativePayoffs = (finalPrices, strike) => {
    const sums = new Float64Array(finalPrices.length);
    const squares = new Float64Array(finalPrices.length);
    let sum = 0;
    let square = 0;
    for (let index = 0; index < finalPrices.length; index += 1) {
        const payoff = callPayoff(finalPrices[index], strike);
        sum += payoff;
        square += payoff * payoff;
        sums[index] = sum;
        squares[index] = square;
    }
    return { sums, squares };
};

// The Monte Carlo estimate after `count` paths: the discounted average payoff,
// its standard error, and the half-width of the 95% confidence interval.
// The error needs at least two paths, before that it is null.
export const estimateAfter = ({ sums, squares }, count, discount) => {
    if (count < 1) return { price: null, standardError: null, halfWidth: null };

    const mean = sums[count - 1] / count;
    const price = discount * mean;
    if (count < 2) return { price, standardError: null, halfWidth: null };

    const variance = Math.max(0, (squares[count - 1] - count * mean * mean) / (count - 1));
    const standardError = discount * Math.sqrt(variance / count);
    return { price, standardError, halfWidth: 1.96 * standardError };
};
