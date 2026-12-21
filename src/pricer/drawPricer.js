// Canvas drawing for the two plots. These functions only draw what they are given:
// the simulation, the timing and the sizes are worked out in pricerEngine.js.
// All coordinates are in CSS pixels; the engine scales the canvas for sharp screens.

import { binCount, fractionToPathCount, pathCountToFraction, priceToFraction } from './plotScales';

// How strongly each part is drawn, from 0 (invisible) to 1 (solid).
const OPACITY = {
    grid: 0.16,
    axis: 0.45,
    // A finished path. Many of them overlap, which is what shades the fan.
    trail: 0.1,
    liveLine: 0.95,
    barOutline: 0.5,
    barFill: 0.9,
    band: 0.13,
    exact: 0.5,
    estimate: 0.95,
};

// A whole number of pixels plus a half, so a 1px line lands on one row of pixels instead of two.
const crisp = (value) => Math.round(value) + 0.5;

// Draws one price path from today up to `steps` time steps, which may end part-way through a step.
// Returns the position of the path's head.
export const strokePath = (context, prices, steps, { pathWidth, height }, config) => {
    const stepWidth = pathWidth / (prices.length - 1);
    const wholeSteps = Math.min(prices.length - 1, Math.floor(steps));

    context.beginPath();
    context.moveTo(0, priceToFraction(prices[0], config) * height);
    let headX = 0;
    let headY = priceToFraction(prices[0], config) * height;
    for (let step = 1; step <= wholeSteps; step += 1) {
        headX = step * stepWidth;
        headY = priceToFraction(prices[step], config) * height;
        context.lineTo(headX, headY);
    }
    const partial = steps - wholeSteps;
    if (partial > 0 && wholeSteps < prices.length - 1) {
        const price = prices[wholeSteps] + (prices[wholeSteps + 1] - prices[wholeSteps]) * partial;
        headX = (wholeSteps + partial) * stepWidth;
        headY = priceToFraction(price, config) * height;
        context.lineTo(headX, headY);
    }
    context.stroke();
    return { x: headX, y: headY };
};

// Adds one finished path to the picture that holds all the finished paths.
export const strokeTrail = (context, prices, geometry, config, color) => {
    context.globalAlpha = OPACITY.trail;
    context.strokeStyle = color;
    context.lineWidth = 1;
    strokePath(context, prices, prices.length - 1, geometry, config);
};

// The main plot: grid, finished paths, paths still travelling, and the histogram of final prices.
// `fade` runs from 1 to 0 as a finished run clears to make room for the next one.
export const drawPlot = (context, { width, height, color, config, trailImage, livePaths, binCounts, strike, fade }) => {
    const pathWidth = width * config.pathAreaShare;
    const geometry = { pathWidth, height };

    context.clearRect(0, 0, width, height);
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 1;
    context.lineJoin = 'round';

    // Grid lines at the labelled prices.
    context.globalAlpha = OPACITY.grid;
    context.beginPath();
    for (const tick of config.priceTicks) {
        const y = crisp(priceToFraction(tick, config) * height);
        context.moveTo(0, y);
        context.lineTo(pathWidth, y);
    }
    context.stroke();

    // The expiry line, which the histogram grows from.
    context.globalAlpha = OPACITY.axis;
    context.beginPath();
    context.moveTo(crisp(pathWidth), 0);
    context.lineTo(crisp(pathWidth), height);
    context.stroke();

    // Finished paths, kept as one image so they are not redrawn every frame.
    if (trailImage) {
        context.globalAlpha = fade;
        context.drawImage(trailImage, 0, 0, width, height);
    }

    // Paths that are still on their way to expiry, each with a dot at its head.
    context.globalAlpha = OPACITY.liveLine * fade;
    for (const { prices, steps } of livePaths) {
        const head = strokePath(context, prices, steps, geometry, config);
        context.beginPath();
        context.arc(head.x, head.y, 1.6, 0, 2 * Math.PI);
        context.fill();
    }

    // Today's price, where every path starts.
    context.globalAlpha = 1;
    context.beginPath();
    context.arc(0, priceToFraction(config.spot, config) * height, 3, 0, 2 * Math.PI);
    context.fill();

    // Histogram of final prices. The part of each bar above the strike is filled:
    // those are the paths on which the option pays out.
    let tallest = 5;
    for (const count of binCounts) tallest = Math.max(tallest, count);
    const barRoom = width - pathWidth - 4;
    const strikeY = priceToFraction(strike, config) * height;
    const bars = binCount(config);

    for (let bin = 0; bin < bars; bin += 1) {
        if (binCounts[bin] === 0) continue;
        const top = priceToFraction(config.priceMin + (bin + 1) * config.binWidth, config) * height + 1;
        const bottom = priceToFraction(config.priceMin + bin * config.binWidth, config) * height;
        const left = Math.round(pathWidth) + 1;
        const length = Math.max(1, (binCounts[bin] / tallest) * barRoom);

        const filledBottom = Math.min(bottom, strikeY);
        if (filledBottom > top) {
            context.globalAlpha = OPACITY.barFill * fade;
            context.fillRect(left, top, length, filledBottom - top);
        }
        context.globalAlpha = OPACITY.barOutline * fade;
        context.strokeRect(left + 0.5, crisp(top) - 1, Math.max(0, length - 1), Math.max(0, Math.round(bottom - top) - 1));
    }

    context.globalAlpha = 1;
};

// The convergence plot: the running estimate against the number of paths, on a logarithmic axis.
// The exact price is the centre line, and the shaded funnel is the 95% confidence band around it.
export const drawConvergence = (context, { width, height, color, config, cumulative, count, discount, exactPrice, payoffSpread, fade }) => {
    const { pathCount } = config;
    const middle = height / 2;
    // The vertical scale: one standard deviation of the discounted payoff reaches the top and bottom edges.
    const reach = (middle - 3) / Math.max(payoffSpread, 1e-6);
    const yOf = (price) => middle - (price - exactPrice) * reach;

    context.clearRect(0, 0, width, height);
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 1;
    context.lineJoin = 'round';

    // Grid lines at each tenfold step in the number of paths.
    context.globalAlpha = OPACITY.grid;
    context.beginPath();
    for (let paths = 1; paths <= pathCount; paths *= 10) {
        const x = Math.min(width - 0.5, crisp(pathCountToFraction(paths, pathCount) * width));
        context.moveTo(x, 0);
        context.lineTo(x, height);
    }
    context.stroke();

    // The exact Black-Scholes price.
    context.globalAlpha = OPACITY.exact;
    context.beginPath();
    context.moveTo(0, crisp(middle));
    context.lineTo(width, crisp(middle));
    context.stroke();

    if (count < 2) {
        context.globalAlpha = 1;
        return;
    }

    // The 95% band, from the spread of the payoffs seen so far: it halves each time the paths quadruple.
    const mean = cumulative.sums[count - 1] / count;
    const spreadSoFar = discount * Math.sqrt(Math.max(0, (cumulative.squares[count - 1] - count * mean * mean) / (count - 1)));
    context.save();
    context.beginPath();
    context.rect(0, 0, width, height);
    context.clip();

    context.globalAlpha = OPACITY.band * fade;
    context.beginPath();
    for (let x = 0; x <= width; x += 2) {
        const halfWidth = 1.96 * spreadSoFar / Math.sqrt(fractionToPathCount(x / width, pathCount));
        context.lineTo(x, yOf(exactPrice + halfWidth));
    }
    for (let x = width; x >= 0; x -= 2) {
        const halfWidth = 1.96 * spreadSoFar / Math.sqrt(fractionToPathCount(x / width, pathCount));
        context.lineTo(x, yOf(exactPrice - halfWidth));
    }
    context.closePath();
    context.fill();

    // The running estimate, up to the number of paths finished so far.
    const headX = pathCountToFraction(count, pathCount) * width;
    const headY = yOf(discount * mean);
    context.globalAlpha = OPACITY.estimate * fade;
    context.lineWidth = 1.25;
    context.beginPath();
    for (let x = 0; x <= headX; x += 1) {
        const paths = Math.min(count, Math.max(1, Math.round(fractionToPathCount(x / width, pathCount))));
        context.lineTo(x, yOf(discount * cumulative.sums[paths - 1] / paths));
    }
    context.lineTo(headX, headY);
    context.stroke();
    context.restore();

    // A dot at the latest estimate, kept inside the plot when the early estimates swing past its edges.
    context.globalAlpha = fade;
    context.beginPath();
    context.arc(Math.min(width - 3, headX), Math.min(height - 3, Math.max(3, headY)), 2.5, 0, 2 * Math.PI);
    context.fill();
    context.globalAlpha = 1;
};
