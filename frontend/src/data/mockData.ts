/**
 * Create sample data to use for testing during frontend development.
 * Will be replaced later with working backend data.
 */

import type {Stock, StockPricePoint, Transaction, PortfolioSummary} from "../types";

// sample portfolio summary
export const portfolioSummary: PortfolioSummary = {
    portfolioValue: 24850.00,
    totalInvested: 23600.00,
    gainLoss: 1250.00,
    gainLossPercentage: 5.30,
    positions: 8
};

// sample portfolio
export const portfolio: PortfolioSummary = {
    portfolioValue: 24850.00,
    totalInvested: 23600.00,
    gainLoss: 1250.00,
    gainLossPercentage: 5.3,
    positions: 8
}

// sample array of Stocks
export const stocks: Stock[] = [
    {
        ticker: "AAPL",
        companyName: "Apple Inc.",
        shares: 20,
        averageCost: 190.00,
        currentPrice: 215.00
    },
    {
        ticker: "MSFT",
        companyName: "Microsoft",
        shares: 10,
        averageCost: 390.00,
        currentPrice: 425.00
    },
    {
        ticker: "NVDA",
        companyName: "NVIDIA",
        shares: 15,
        averageCost: 110.00,
        currentPrice: 145.00
    },
    {
        ticker: "GOOGL",
        companyName: "Alphabet Inc.",
        shares: 12,
        averageCost: 165.00,
        currentPrice: 175.00
    }
];

/**
 * Historical stock prices used by the Portfolio performance chart.
 *
 * The object is organized by ticker symbol.
 *
 * For example:
 * stockPriceHistory["AAPL"] returns Apple's historical price data.
 *
 * These values are fictional sample data for frontend development.
 */
export const stockPriceHistory: Record<string, StockPricePoint[]> = {
    AAPL: [
        { date: "Dec 1", price: 205 },
        { date: "Dec 3", price: 208 },
        { date: "Dec 5", price: 204 },
        { date: "Dec 7", price: 211 },
        { date: "Dec 9", price: 209 },
        { date: "Dec 11", price: 213 },
        { date: "Dec 13", price: 215 }
    ],

    MSFT: [
        { date: "Dec 1", price: 405 },
        { date: "Dec 3", price: 410 },
        { date: "Dec 5", price: 408 },
        { date: "Dec 7", price: 416 },
        { date: "Dec 9", price: 419 },
        { date: "Dec 11", price: 422 },
        { date: "Dec 13", price: 425 }
    ],

    NVDA: [
        { date: "Dec 1", price: 125 },
        { date: "Dec 3", price: 128 },
        { date: "Dec 5", price: 130 },
        { date: "Dec 7", price: 127 },
        { date: "Dec 9", price: 138 },
        { date: "Dec 11", price: 141 },
        { date: "Dec 13", price: 145 }
    ],

    GOOGL: [
        { date: "Dec 1", price: 168 },
        { date: "Dec 3", price: 170 },
        { date: "Dec 5", price: 169 },
        { date: "Dec 7", price: 172 },
        { date: "Dec 9", price: 173 },
        { date: "Dec 11", price: 174 },
        { date: "Dec 13", price: 175 }
    ]
};

// sample array of transactions
export const transactions: Transaction[] = [
    {
        id: 1,
        ticker: "AAPL",
        type: "BUY",
        shares: 5,
        price: 190.00,
        date: "2026-12-10"
    },
    {
        id: 2,
        ticker: "MSFT",
        type: "BUY",
        shares: 2,
        price: 410.00,
        date: "2026-12-09"
    },
    {
        id: 3,
        ticker: "NVDA",
        type: "SELL",
        shares: 3,
        price: 145.00,
        date: "2026-12-08"
    }
];

export const performanceData = [
    { date: "Dec 1", value: 22100 },
    { date: "Dec 3", value: 22500 },
    { date: "Dec 5", value: 22250 },
    { date: "Dec 7", value: 23000 },
    { date: "Dec 9", value: 23400 },
    { date: "Dec 11", value: 23900 },
    { date: "Dec 13", value: 24850 }
];