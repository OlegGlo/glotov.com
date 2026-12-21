// Closed-form pricing of a European call, used as the exact answer the simulation converges on.

// Cumulative distribution function of the standard normal distribution.
// Zelen and Severo's polynomial approximation (Abramowitz and Stegun 26.2.17), accurate to about 1e-7.
export const normalCdf = (x) => {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const polynomial = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    const upperTail = Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI) * polynomial;
    return x >= 0 ? 1 - upperTail : upperTail;
};

// Value today of one unit of currency paid at expiry.
export const discountFactor = ({ rate, years }) => Math.exp(-rate * years);

// Black-Scholes price of a European call option.
export const blackScholesCall = ({ spot, strike, rate, volatility, years }) => {
    const spread = volatility * Math.sqrt(years);
    const d1 = (Math.log(spot / strike) + (rate + 0.5 * volatility * volatility) * years) / spread;
    const d2 = d1 - spread;
    return spot * normalCdf(d1) - strike * discountFactor({ rate, years }) * normalCdf(d2);
};

// What a call pays at expiry for a given final price.
export const callPayoff = (finalPrice, strike) => Math.max(finalPrice - strike, 0);
