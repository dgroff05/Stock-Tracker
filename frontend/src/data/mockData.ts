
/**
 * Sample data for frontend development.
 * This data will eventually be replaced with backend data.
 */

import type {
    Stock,
    HistoricalStockPoint,
    Transaction,
    PortfolioSummary
} from "../types";

/**
 * Demo account information.
 */
export const demoAccount = {
    name: "Demo Investor",
    accountType: "Individual",
    currency: "USD",
    historyStartDate: "2026-12-01",
    historyEndDate: "2026-12-13"
};

/**
 * Opening portfolio holdings.
 * Represents shares owned as of November 30, 2026.
 */
export const openingHoldings = [
    { ticker: "AAPL", shares: 15 },
    { ticker: "MSFT", shares: 8 },
    { ticker: "NVDA", shares: 18 },
    { ticker: "GOOGL", shares: 12 },
    { ticker: "AMZN", shares: 8 },
    { ticker: "TSLA", shares: 6 },
    { ticker: "META", shares: 5 },
    { ticker: "JPM", shares: 10 },
    { ticker: "COST", shares: 3 },
    { ticker: "AMD", shares: 12 },
    { ticker: "NFLX", shares: 4 },
    { ticker: "DIS", shares: 15 }
];

/**
 * Opening cash balance as of November 30, 2026.
 */
export const openingCashBalance = 5000;

/**
 * Current stock positions.
 */
export const stocks: Stock[] = [
    {
        ticker: "AAPL",
        companyName: "Apple Inc.",
        shares: 20,
        sector: "technology",
        industry: "consumer electronics",
        averageCost: 190.00,
        currentPrice: 215.00
    },
    {
        ticker: "MSFT",
        companyName: "Microsoft",
        shares: 10,
        sector: "technology",
        industry: "software",
        averageCost: 390.00,
        currentPrice: 425.00
    },
    {
        ticker: "NVDA",
        companyName: "NVIDIA",
        shares: 15,
        sector: "technology",
        industry: "semiconductors",
        averageCost: 110.00,
        currentPrice: 145.00
    },
    {
        ticker: "GOOGL",
        companyName: "Alphabet Inc.",
        shares: 12,
        sector: "communication services",
        industry: "interactive media",
        averageCost: 165.00,
        currentPrice: 175.00
    },
    {
        ticker: "AMZN",
        companyName: "Amazon",
        shares: 8,
        sector: "consumer discretionary",
        industry: "broadline retail",
        averageCost: 180.00,
        currentPrice: 195.00
    },
    {
        ticker: "TSLA",
        companyName: "Tesla",
        shares: 6,
        sector: "consumer discretionary",
        industry: "automobiles",
        averageCost: 250.00,
        currentPrice: 230.00
    },
    {
        ticker: "META",
        companyName: "Meta Platforms",
        shares: 5,
        sector: "communication services",
        industry: "interactive media",
        averageCost: 500.00,
        currentPrice: 620.00
    },
    {
        ticker: "JPM",
        companyName: "JPMorgan Chase",
        shares: 10,
        sector: "financials",
        industry: "banks",
        averageCost: 220.00,
        currentPrice: 245.00
    },
    {
        ticker: "COST",
        companyName: "Costco",
        shares: 3,
        sector: "consumer staples",
        industry: "consumer defensive retail",
        averageCost: 900.00,
        currentPrice: 950.00
    },
    {
        ticker: "AMD",
        companyName: "Advanced Micro Devices",
        shares: 12,
        sector: "technology",
        industry: "semiconductors",
        averageCost: 150.00,
        currentPrice: 165.00
    },
    {
        ticker: "NFLX",
        companyName: "Netflix",
        shares: 4,
        sector: "communication services",
        industry: "entertainment",
        averageCost: 700.00,
        currentPrice: 680.00
    },
    {
        ticker: "DIS",
        companyName: "Walt Disney",
        shares: 15,
        sector: "communication services",
        industry: "entertainment",
        averageCost: 100.00,
        currentPrice: 112.00
    }
];

/**
 * Historical transactions, sorted chronologically.
 * Transactions are reflected in end-of-day holdings.
 */
/**
 * Historical transactions, sorted chronologically.
 * Transactions are reflected in end-of-day holdings.
 */
export const transactions: Transaction[] = [
    // December 2
    { id: 1, ticker: "AAPL", type: "BUY", shares: 3, price: 207.00, date: "2026-12-02" },

    // December 3
    { id: 2, ticker: "MSFT", type: "BUY", shares: 4, price: 410.00, date: "2026-12-03" },
    { id: 3, ticker: "TSLA", type: "BUY", shares: 2, price: 262.00, date: "2026-12-03" },

    // December 4
    { id: 4, ticker: "NVDA", type: "BUY", shares: 2, price: 129.00, date: "2026-12-04" },
    { id: 5, ticker: "AMZN", type: "BUY", shares: 4, price: 186.00, date: "2026-12-04" },

    // December 5
    { id: 6, ticker: "META", type: "BUY", shares: 2, price: 575.00, date: "2026-12-05" },
    { id: 7, ticker: "JPM", type: "BUY", shares: 3, price: 231.00, date: "2026-12-05" },

    // December 6
    { id: 8, ticker: "AMD", type: "BUY", shares: 4, price: 157.00, date: "2026-12-06" },
    { id: 9, ticker: "NFLX", type: "BUY", shares: 2, price: 710.00, date: "2026-12-06" },

    // December 7
    { id: 10, ticker: "DIS", type: "BUY", shares: 5, price: 107.00, date: "2026-12-07" },
    { id: 11, ticker: "AAPL", type: "SELL", shares: 3, price: 211.00, date: "2026-12-07" },

    // December 8
    { id: 12, ticker: "MSFT", type: "SELL", shares: 4, price: 416.00, date: "2026-12-08" },
    { id: 13, ticker: "TSLA", type: "SELL", shares: 2, price: 245.00, date: "2026-12-08" },
    { id: 14, ticker: "NVDA", type: "SELL", shares: 3, price: 135.00, date: "2026-12-08" },

    // December 9
    { id: 15, ticker: "NVDA", type: "SELL", shares: 2, price: 138.00, date: "2026-12-09" },
    { id: 16, ticker: "AMZN", type: "SELL", shares: 4, price: 192.00, date: "2026-12-09" },
    { id: 17, ticker: "MSFT", type: "BUY", shares: 2, price: 410.00, date: "2026-12-09" },

    // December 10
    { id: 18, ticker: "META", type: "SELL", shares: 2, price: 600.00, date: "2026-12-10" },
    { id: 19, ticker: "JPM", type: "SELL", shares: 3, price: 240.00, date: "2026-12-10" },
    { id: 20, ticker: "AAPL", type: "BUY", shares: 5, price: 190.00, date: "2026-12-10" },

    // December 11
    { id: 21, ticker: "AMD", type: "SELL", shares: 4, price: 162.00, date: "2026-12-11" },

    // December 12
    { id: 22, ticker: "NFLX", type: "SELL", shares: 2, price: 690.00, date: "2026-12-12" },

    // December 13
    { id: 23, ticker: "DIS", type: "SELL", shares: 5, price: 112.00, date: "2026-12-13" }
];

/**
 * Historical stock prices.
 * Values are fictional and used for frontend development.
 */
type HistoricalPrice = Pick<HistoricalStockPoint, "date" | "price">;

const historicalPrices: Record<string, HistoricalPrice[]> = {
    AAPL: [
        { date: "2026-12-01", price: 205 },
        { date: "2026-12-03", price: 208 },
        { date: "2026-12-05", price: 204 },
        { date: "2026-12-07", price: 211 },
        { date: "2026-12-09", price: 209 },
        { date: "2026-12-11", price: 213 },
        { date: "2026-12-13", price: 215 }
    ],
    MSFT: [
        { date: "2026-12-01", price: 405 },
        { date: "2026-12-03", price: 410 },
        { date: "2026-12-05", price: 408 },
        { date: "2026-12-07", price: 416 },
        { date: "2026-12-09", price: 419 },
        { date: "2026-12-11", price: 422 },
        { date: "2026-12-13", price: 425 }
    ],
    NVDA: [
        { date: "2026-12-01", price: 125 },
        { date: "2026-12-03", price: 128 },
        { date: "2026-12-05", price: 130 },
        { date: "2026-12-07", price: 127 },
        { date: "2026-12-09", price: 138 },
        { date: "2026-12-11", price: 141 },
        { date: "2026-12-13", price: 145 }
    ],
    GOOGL: [
        { date: "2026-12-01", price: 168 },
        { date: "2026-12-03", price: 170 },
        { date: "2026-12-05", price: 169 },
        { date: "2026-12-07", price: 172 },
        { date: "2026-12-09", price: 173 },
        { date: "2026-12-11", price: 174 },
        { date: "2026-12-13", price: 175 }
    ],
    AMZN: [
        { date: "2026-12-01", price: 185 },
        { date: "2026-12-03", price: 187 },
        { date: "2026-12-05", price: 184 },
        { date: "2026-12-07", price: 190 },
        { date: "2026-12-09", price: 192 },
        { date: "2026-12-11", price: 193 },
        { date: "2026-12-13", price: 195 }
    ],
    TSLA: [
        { date: "2026-12-01", price: 265 },
        { date: "2026-12-03", price: 260 },
        { date: "2026-12-05", price: 255 },
        { date: "2026-12-07", price: 248 },
        { date: "2026-12-09", price: 245 },
        { date: "2026-12-11", price: 238 },
        { date: "2026-12-13", price: 230 }
    ],
    META: [
        { date: "2026-12-01", price: 570 },
        { date: "2026-12-03", price: 580 },
        { date: "2026-12-05", price: 575 },
        { date: "2026-12-07", price: 590 },
        { date: "2026-12-09", price: 600 },
        { date: "2026-12-11", price: 610 },
        { date: "2026-12-13", price: 620 }
    ],
    JPM: [
        { date: "2026-12-01", price: 232 },
        { date: "2026-12-03", price: 235 },
        { date: "2026-12-05", price: 231 },
        { date: "2026-12-07", price: 238 },
        { date: "2026-12-09", price: 240 },
        { date: "2026-12-11", price: 243 },
        { date: "2026-12-13", price: 245 }
    ],
    COST: [
        { date: "2026-12-01", price: 920 },
        { date: "2026-12-03", price: 925 },
        { date: "2026-12-05", price: 918 },
        { date: "2026-12-07", price: 930 },
        { date: "2026-12-09", price: 940 },
        { date: "2026-12-11", price: 945 },
        { date: "2026-12-13", price: 950 }
    ],
    AMD: [
        { date: "2026-12-01", price: 155 },
        { date: "2026-12-03", price: 152 },
        { date: "2026-12-05", price: 157 },
        { date: "2026-12-07", price: 160 },
        { date: "2026-12-09", price: 158 },
        { date: "2026-12-11", price: 162 },
        { date: "2026-12-13", price: 165 }
    ],
    NFLX: [
        { date: "2026-12-01", price: 720 },
        { date: "2026-12-03", price: 715 },
        { date: "2026-12-05", price: 710 },
        { date: "2026-12-07", price: 705 },
        { date: "2026-12-09", price: 695 },
        { date: "2026-12-11", price: 690 },
        { date: "2026-12-13", price: 680 }
    ],
    DIS: [
        { date: "2026-12-01", price: 104 },
        { date: "2026-12-03", price: 105 },
        { date: "2026-12-05", price: 103 },
        { date: "2026-12-07", price: 107 },
        { date: "2026-12-09", price: 109 },
        { date: "2026-12-11", price: 110 },
        { date: "2026-12-13", price: 112 }
    ]
};


/**
 * Combined historical stock data.
 * Each point contains the stock price and shares owned on that date.
 */
export const stockHistory: Record<string, HistoricalStockPoint[]> =
    Object.fromEntries(
        Object.entries(historicalPrices).map(([ticker, pricePoints]) => {
            const openingShares = openingHoldings.find(
                holding => holding.ticker === ticker
            )?.shares ?? 0;

            const history = pricePoints.map(({ date, price }) => {
                const shares = transactions
                    .filter(transaction =>
                        transaction.ticker === ticker &&
                        transaction.date <= date
                    )
                    .reduce((total, transaction) => {
                        return total + (
                            transaction.type === "BUY"
                                ? transaction.shares
                                : -transaction.shares
                        );
                    }, openingShares);

                return { date, price, shares };
            });

            return [ticker, history];
        })
    );

/**
 * Sample portfolio summary.
 *
 * These values are temporary and will eventually be calculated
 * from the current positions and cash balance.
 */
export const portfolioSummary: PortfolioSummary = {
    portfolioValue: 30545.00,
    totalInvested: 23600.00,
    gainLoss: 6945.00,
    gainLossPercentage: 29.43,
    positions: stocks.length
};

// Temporary compatibility alias.
export const portfolio = portfolioSummary;

/**
 * Temporary portfolio performance data.
 * Will eventually be derived from historical portfolio values.
 */
export const performanceData = [
    { date: "2026-12-01", value: 22100 },
    { date: "2026-12-03", value: 22500 },
    { date: "2026-12-05", value: 22250 },
    { date: "2026-12-07", value: 23000 },
    { date: "2026-12-09", value: 23400 },
    { date: "2026-12-11", value: 23900 },
    { date: "2026-12-13", value: 24850 }
];
