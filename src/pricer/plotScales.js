// Where things sit on the two plots. Positions are fractions of the plot's size,
// so the canvas drawing and the HTML labels on top of it always agree.

// Vertical position of a price on the main plot: 0 is the top edge, 1 the bottom edge.
export const priceToFraction = (price, { priceMin, priceMax }) => (priceMax - price) / (priceMax - priceMin);

// The inverse: the price at a vertical position on the main plot.
export const fractionToPrice = (fraction, { priceMin, priceMax }) => priceMax - fraction * (priceMax - priceMin);

// Keeps a strike inside the range the visitor may drag it over, on a whole number.
export const clampStrike = (strike, { strikeMin, strikeMax }) => Math.min(strikeMax, Math.max(strikeMin, Math.round(strike)));

// The final-price histogram: how many bars it has, and which bar a price falls in.
// Prices beyond either end of the axis are counted in the outermost bar.
export const binCount = ({ priceMin, priceMax, binWidth }) => Math.round((priceMax - priceMin) / binWidth);

export const binIndex = (price, config) => {
    const index = Math.floor((price - config.priceMin) / config.binWidth);
    return Math.min(binCount(config) - 1, Math.max(0, index));
};

// Horizontal position of a path count on the convergence plot, which has a logarithmic axis:
// 1 path is the left edge, the full run is the right edge.
export const pathCountToFraction = (count, pathCount) => Math.log(count) / Math.log(pathCount);

// The inverse: the path count at a horizontal position on the convergence plot.
export const fractionToPathCount = (fraction, pathCount) => Math.pow(pathCount, fraction);
