/**
 * Create sample data to use for testing during frontend development.
 * Will be replaced later with working backend data.
 */

import type {Stock, Transaction, PortfolioSummary} from "../types";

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