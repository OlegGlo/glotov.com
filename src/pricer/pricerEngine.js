// Runs the pricer on its two canvases: it keeps time, works out how much of the current run
// has happened, and redraws. It knows nothing about React; MonteCarloPricer.jsx owns one engine.

import { drawConvergence, drawPlot, strokeTrail } from './drawPricer';
import { blackScholesCall, discountFactor } from './optionMath';
import { binCount, binIndex } from './plotScales';
import { completedCount, cumulativePayoffs, estimateAfter, simulateRun } from './simulation';

// The readouts next to the plots are refreshed this often, not on every frame.
const READOUT_INTERVAL_MS = 80;
// Screens sharper than this are drawn at this sharpness, which is enough for thin lines.
const MAX_PIXEL_RATIO = 2;
// A frame that arrives later than this (a background tab, a stalled page) counts as this long,
// so the run carries on from where it was instead of jumping ahead.
const LONGEST_FRAME_SECONDS = 0.1;

// Starts the pricer on the given canvases.
// `onReadout` is called with { paths, price, halfWidth } as the run progresses.
// Returns { setStrike, destroy }.
export const createPricerEngine = ({ plotCanvas, convergenceCanvas, config, onReadout }) => {
    const plot = plotCanvas.getContext('2d');
    const convergence = convergenceCanvas.getContext('2d');
    if (!plot || !convergence) {
        return { setStrike: () => {}, destroy: () => {} };
    }

    const color = getComputedStyle(plotCanvas).getPropertyValue('--fg').trim();
    const discount = discountFactor(config);
    const runEnds = config.sweepSeconds + config.runSeconds;
    const cycleSeconds = runEnds + config.holdSeconds;
    // Visitors who ask their system for less motion get the finished run as a still picture.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Finished paths are drawn once onto this hidden canvas, then copied onto the plot each frame.
    const trailCanvas = document.createElement('canvas');
    const trail = trailCanvas.getContext('2d');

    let size = { plotWidth: 0, plotHeight: 0, convergenceWidth: 0, convergenceHeight: 0, pixelRatio: 1 };
    let strike = config.strike;
    let seed = 1;
    let run = null;
    let cumulative = null;
    let exactPrice = 0;
    let payoffSpread = 0;
    let elapsed = 0;
    // How far through the run the histogram and the trail picture have been brought up to date.
    let countedPaths = 0;
    let trailedPaths = 0;
    const binCounts = new Int32Array(binCount(config));

    let frameId = null;
    let lastFrameAt = 0;
    let lastReadoutAt = -Infinity;

    const geometry = () => ({ pathWidth: size.plotWidth * config.pathAreaShare, height: size.plotHeight });

    // Everything that depends on the strike: the running totals, the exact price, and the convergence plot's scale.
    const applyStrike = () => {
        cumulative = cumulativePayoffs(run.finalPrices, strike);
        exactPrice = blackScholesCall({ ...config, strike });
        payoffSpread = estimateAfter(cumulative, config.pathCount, discount).standardError * Math.sqrt(config.pathCount);
    };

    const clearProgress = () => {
        countedPaths = 0;
        trailedPaths = 0;
        binCounts.fill(0);
        trail.clearRect(0, 0, size.plotWidth, size.plotHeight);
    };

    const startRun = (nextSeed) => {
        seed = nextSeed;
        run = simulateRun(config, seed);
        applyStrike();
        elapsed = still ? runEnds : 0;
        clearProgress();
    };

    // Brings the histogram and the trail picture up to the current moment of the run.
    const advance = () => {
        const count = completedCount(elapsed, config);
        while (countedPaths < count) {
            binCounts[binIndex(run.finalPrices[countedPaths], config)] += 1;
            countedPaths += 1;
        }
        while (trailedPaths < run.drawnPaths.length && run.drawnPaths[trailedPaths].completesAt <= elapsed) {
            strokeTrail(trail, run.drawnPaths[trailedPaths].prices, geometry(), config, color);
            trailedPaths += 1;
        }
    };

    const render = (now, forceReadout) => {
        if (size.plotWidth === 0) return;
        advance();

        const livePaths = [];
        for (let index = trailedPaths; index < run.drawnPaths.length; index += 1) {
            const path = run.drawnPaths[index];
            if (path.startsAt > elapsed) break;
            livePaths.push({ prices: path.prices, steps: (elapsed - path.startsAt) / config.sweepSeconds * config.stepsPerPath });
        }

        // The finished run fades out over the last moments of the hold.
        const fade = still ? 1 : Math.min(1, Math.max(0, (cycleSeconds - elapsed) / config.fadeSeconds));

        drawPlot(plot, {
            width: size.plotWidth,
            height: size.plotHeight,
            color,
            config,
            trailImage: trailCanvas.width > 0 ? trailCanvas : null,
            livePaths,
            binCounts,
            strike,
            fade,
        });
        drawConvergence(convergence, {
            width: size.convergenceWidth,
            height: size.convergenceHeight,
            color,
            config,
            cumulative,
            count: countedPaths,
            discount,
            exactPrice,
            payoffSpread,
            fade,
        });

        if (forceReadout || now - lastReadoutAt >= READOUT_INTERVAL_MS) {
            lastReadoutAt = now;
            const { price, halfWidth } = estimateAfter(cumulative, countedPaths, discount);
            onReadout({ paths: countedPaths, price, halfWidth });
        }
    };

    const frame = (now) => {
        elapsed += Math.min(LONGEST_FRAME_SECONDS, (now - lastFrameAt) / 1000);
        lastFrameAt = now;
        if (elapsed >= cycleSeconds) startRun(seed + 1);
        render(now, false);
        frameId = requestAnimationFrame(frame);
    };

    const play = () => {
        if (still || frameId !== null) return;
        lastFrameAt = performance.now();
        frameId = requestAnimationFrame(frame);
    };

    const pause = () => {
        if (frameId === null) return;
        cancelAnimationFrame(frameId);
        frameId = null;
    };

    // Matches the canvases' pixel grids to their size on screen, then redraws.
    // The trail picture is rebuilt from the finished paths, since resizing a canvas clears it.
    const fitCanvas = (canvas, context, width, height, pixelRatio) => {
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const resize = () => {
        const pixelRatio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1);
        size = {
            plotWidth: plotCanvas.clientWidth,
            plotHeight: plotCanvas.clientHeight,
            convergenceWidth: convergenceCanvas.clientWidth,
            convergenceHeight: convergenceCanvas.clientHeight,
            pixelRatio,
        };
        fitCanvas(plotCanvas, plot, size.plotWidth, size.plotHeight, pixelRatio);
        fitCanvas(trailCanvas, trail, size.plotWidth, size.plotHeight, pixelRatio);
        fitCanvas(convergenceCanvas, convergence, size.convergenceWidth, size.convergenceHeight, pixelRatio);
        trailedPaths = 0;
        render(performance.now(), true);
    };

    startRun(seed);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(plotCanvas);
    resizeObserver.observe(convergenceCanvas);

    // The run only advances while the figure is on screen, so a visitor sees it from the start.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) play();
        else pause();
    });
    visibilityObserver.observe(plotCanvas);

    return {
        // Moves the strike. The paths do not depend on it, so the estimate updates at once.
        setStrike: (nextStrike) => {
            if (nextStrike === strike) return;
            strike = nextStrike;
            applyStrike();
            render(performance.now(), true);
        },
        destroy: () => {
            pause();
            resizeObserver.disconnect();
            visibilityObserver.disconnect();
        },
    };
};
