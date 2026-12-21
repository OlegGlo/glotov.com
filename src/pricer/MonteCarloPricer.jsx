import './pricer.css';

import { useEffect, useRef, useState } from 'react';

import { blackScholesCall } from './optionMath';
import { createPricerEngine } from './pricerEngine';
import { PRICER } from './pricerConfig';
import { clampStrike, fractionToPrice, pathCountToFraction, priceToFraction } from './plotScales';

const formatCount = (count) => count.toLocaleString('en-US');
const formatPercent = (fraction) => `${Math.round(fraction * 100)}%`;
// Path counts on the convergence plot's axis, kept short so they fit a phone: 100, 1K, 10K.
const formatAxisCount = (count) => (count >= 1000 ? `${count / 1000}K` : `${count}`);

// The labelled points of the convergence plot's axis: every tenfold step between 1 path and the full run.
const convergenceTicks = [];
for (let paths = 10; paths < PRICER.pathCount; paths *= 10) {
    convergenceTicks.push(paths);
}

// How far the strike moves for each key while the strike line has keyboard focus.
const strikeAfterKey = (key, strike) => {
    if (key === 'ArrowUp' || key === 'ArrowRight') return strike + 1;
    if (key === 'ArrowDown' || key === 'ArrowLeft') return strike - 1;
    if (key === 'PageUp') return strike + 5;
    if (key === 'PageDown') return strike - 5;
    if (key === 'Home') return PRICER.strikeMin;
    if (key === 'End') return PRICER.strikeMax;
    return null;
};

// A live Monte Carlo pricer for a European call option, sized to the width of its parent.
// Simulated price paths fan out from today's price to expiry, a histogram of where they end builds up,
// and the running estimate closes in on the exact Black-Scholes price. The strike line can be dragged.
// This is the only file in src/pricer that the rest of the site imports.
export const MonteCarloPricer = () => {

    const plotArea = useRef(null);
    const plotCanvas = useRef(null);
    const convergenceCanvas = useRef(null);
    const engine = useRef(null);
    // While the strike line is being dragged: how far the pointer is from the line, in price.
    const grabOffset = useRef(0);

    const [strike, setStrike] = useState(PRICER.strike);
    const [readout, setReadout] = useState({ paths: 0, price: null, halfWidth: null });

    useEffect(() => {
        const created = createPricerEngine({
            plotCanvas: plotCanvas.current,
            convergenceCanvas: convergenceCanvas.current,
            config: PRICER,
            onReadout: setReadout,
        });
        engine.current = created;
        return () => {
            created.destroy();
            engine.current = null;
        };
    }, []);

    useEffect(() => {
        engine.current.setStrike(strike);
    }, [strike]);

    const priceAtPointer = (event) => {
        const box = plotArea.current.getBoundingClientRect();
        return fractionToPrice((event.clientY - box.top) / box.height, PRICER);
    };

    const startDrag = (event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        grabOffset.current = priceAtPointer(event) - strike;
    };

    const drag = (event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        setStrike(clampStrike(priceAtPointer(event) - grabOffset.current, PRICER));
    };

    const nudge = (event) => {
        const next = strikeAfterKey(event.key, strike);
        if (next === null) return;
        event.preventDefault();
        setStrike(clampStrike(next, PRICER));
    };

    const exactPrice = blackScholesCall({ ...PRICER, strike });

    return (
        <figure className='pricer' aria-label='A Monte Carlo simulation pricing a call option, next to its exact Black-Scholes price'>
            <figcaption className='pricerHeader'>
                <div>Fig. 1 · Pricing a call option</div>
                <div className='pricerSoft'>Spot {PRICER.spot} · Vol {formatPercent(PRICER.volatility)} · Rate {formatPercent(PRICER.rate)} · {PRICER.years}Y</div>
            </figcaption>

            <div className='pricerPlot' ref={plotArea}>
                <canvas className='pricerCanvas' ref={plotCanvas} aria-hidden='true' />

                {PRICER.priceTicks.map((tick) => (
                    <span className='pricerPriceTick pricerSoft' style={{ top: `${priceToFraction(tick, PRICER) * 100}%` }} key={tick}>{tick}</span>
                ))}

                <div
                    className='pricerStrike'
                    style={{ top: `${priceToFraction(strike, PRICER) * 100}%` }}
                    role='slider'
                    tabIndex={0}
                    aria-orientation='vertical'
                    aria-label='Strike price'
                    aria-valuemin={PRICER.strikeMin}
                    aria-valuemax={PRICER.strikeMax}
                    aria-valuenow={strike}
                    onPointerDown={startDrag}
                    onPointerMove={drag}
                    onKeyDown={nudge}
                >
                    <span className='pricerStrikeTag'>Strike {strike}</span>
                </div>
            </div>
            <div className='pricerAxis pricerSoft'>
                <span>Today</span>
                <span className='pricerAxisEnd'>Prices at expiry</span>
            </div>

            <div className='pricerRow pricerSoft pricerConvergenceTitle'>
                <span>Paths {formatCount(readout.paths)} of {formatCount(PRICER.pathCount)}</span>
                <span>95% band</span>
            </div>
            <div className='pricerConvergence'>
                <canvas className='pricerCanvas' ref={convergenceCanvas} aria-hidden='true' />
            </div>
            <div className='pricerAxis pricerSoft'>
                <span>1</span>
                {convergenceTicks.map((paths) => (
                    <span className='pricerAxisMiddle' style={{ left: `${pathCountToFraction(paths, PRICER.pathCount) * 100}%` }} key={paths}>{formatAxisCount(paths)}</span>
                ))}
                <span className='pricerAxisEnd'>{formatAxisCount(PRICER.pathCount)}</span>
            </div>

            <dl className='pricerResults'>
                <div>
                    <dt className='pricerSoft'>Monte Carlo</dt>
                    <dd>
                        {readout.price === null ? '···' : readout.price.toFixed(2)}
                        {readout.halfWidth !== null && <span className='pricerError'> ± {readout.halfWidth.toFixed(2)}</span>}
                    </dd>
                </div>
                <div>
                    <dt className='pricerSoft'>Black-Scholes</dt>
                    <dd>{exactPrice.toFixed(2)}</dd>
                </div>
            </dl>

            <p className='pricerHint pricerSoft'>Drag the strike line</p>
        </figure>
    );
};
