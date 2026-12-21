// Every number that defines the Monte Carlo pricer, in one place.
// Prices are in currency units, rates and volatility are per year as fractions, times are in seconds.
export const PRICER = {
    // --- The option: a European call ---
    // Price of the underlying today.
    spot: 100,
    // Strike the figure opens with. The visitor can drag it between the two limits.
    strike: 105,
    strikeMin: 75,
    strikeMax: 150,
    // Risk-free interest rate and volatility of the underlying.
    rate: 0.05,
    volatility: 0.2,
    // Time to expiry, in years.
    years: 1,

    // --- The simulation ---
    // How many price paths one run simulates.
    pathCount: 10000,
    // How many time steps a drawn path is made of.
    stepsPerPath: 64,

    // --- Pacing of one run ---
    // How long a drawn path takes to travel from today to expiry.
    sweepSeconds: 1,
    // How long the run takes after the first path lands. The number of finished paths
    // grows tenfold in equal time: 1, 10, 100, 1,000, 10,000.
    runSeconds: 20,
    // How long the finished run stays on screen before the next one starts, and how long it takes to fade out.
    holdSeconds: 8,
    fadeSeconds: 0.6,
    // Once paths finish faster than this, only some of them are drawn. All of them still count.
    maxDrawnPerSecond: 24,

    // --- The plot ---
    // Price range of the vertical axis, and the prices that get a labelled grid line.
    priceMin: 50,
    priceMax: 190,
    priceTicks: [60, 100, 140, 180],
    // Width of one bar of the final-price histogram.
    binWidth: 5,
    // Share of the plot's width used by the paths. The histogram takes the rest.
    pathAreaShare: 0.76,
};
