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

// sample array of Stocks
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
        averageCost: 180,
        currentPrice: 195
    },
    {
        ticker: "TSLA",
        companyName: "Tesla",
        shares: 6,
        sector: "consumer discretionary",
        industry: "automobiles",
        averageCost: 250,
        currentPrice: 230
    },
    {
        ticker: "META",
        companyName: "Meta Platforms",
        shares: 5,
        sector: "communication services",
        industry: "interactive media",
        averageCost: 500,
        currentPrice: 620
    },
    {
        ticker: "JPM",
        companyName: "JPMorgan Chase",
        shares: 10,
        sector: "financials",
        industry: "banks",
        averageCost: 220,
        currentPrice: 245
    },
    {
        ticker: "COST",
        companyName: "Costco",
        shares: 3,
        sector: "consumer staples",
        industry: "consumer defensive retail",
        averageCost: 900,
        currentPrice: 950
    },
    {
        ticker: "AMD",
        companyName: "Advanced Micro Devices",
        shares: 12,
        sector: "technology",
        industry: "semiconductors",
        averageCost: 150,
        currentPrice: 165
    },
    {
        ticker: "NFLX",
        companyName: "Netflix",
        shares: 4,
        sector: "communication services",
        industry: "entertainment",
        averageCost: 700,
        currentPrice: 680
    },
    {
        ticker: "DIS",
        companyName: "Walt Disney",
        shares: 15,
        sector: "communication services",
        industry: "entertainment",
        averageCost: 100,
        currentPrice: 112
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
    ],
    AMZN: [
        { date: "Dec 1", price: 185 },
        { date: "Dec 3", price: 187 },
        { date: "Dec 5", price: 184 },
        { date: "Dec 7", price: 190 },
        { date: "Dec 9", price: 192 },
        { date: "Dec 11", price: 193 },
        { date: "Dec 13", price: 195 }
    ],
    TSLA: [
        { date: "Dec 1", price: 265 },
        { date: "Dec 3", price: 260 },
        { date: "Dec 5", price: 255 },
        { date: "Dec 7", price: 248 },
        { date: "Dec 9", price: 245 },
        { date: "Dec 11", price: 238 },
        { date: "Dec 13", price: 230 }
    ],
    META: [
        { date: "Dec 1", price: 570 },
        { date: "Dec 3", price: 580 },
        { date: "Dec 5", price: 575 },
        { date: "Dec 7", price: 590 },
        { date: "Dec 9", price: 600 },
        { date: "Dec 11", price: 610 },
        { date: "Dec 13", price: 620 }
    ],
    JPM: [
        { date: "Dec 1", price: 232 },
        { date: "Dec 3", price: 235 },
        { date: "Dec 5", price: 231 },
        { date: "Dec 7", price: 238 },
        { date: "Dec 9", price: 240 },
        { date: "Dec 11", price: 243 },
        { date: "Dec 13", price: 245 }
    ],
    COST: [
        { date: "Dec 1", price: 920 },
        { date: "Dec 3", price: 925 },
        { date: "Dec 5", price: 918 },
        { date: "Dec 7", price: 930 },
        { date: "Dec 9", price: 940 },
        { date: "Dec 11", price: 945 },
        { date: "Dec 13", price: 950 }
    ],
    AMD: [
        { date: "Dec 1", price: 155 },
        { date: "Dec 3", price: 152 },
        { date: "Dec 5", price: 157 },
        { date: "Dec 7", price: 160 },
        { date: "Dec 9", price: 158 },
        { date: "Dec 11", price: 162 },
        { date: "Dec 13", price: 165 }
    ],
    NFLX: [
        { date: "Dec 1", price: 720 },
        { date: "Dec 3", price: 715 },
        { date: "Dec 5", price: 710 },
        { date: "Dec 7", price: 705 },
        { date: "Dec 9", price: 695 },
        { date: "Dec 11", price: 690 },
        { date: "Dec 13", price: 680 }
    ],
    DIS: [
        { date: "Dec 1", price: 104 },
        { date: "Dec 3", price: 105 },
        { date: "Dec 5", price: 103 },
        { date: "Dec 7", price: 107 },
        { date: "Dec 9", price: 109 },
        { date: "Dec 11", price: 110 },
        { date: "Dec 13", price: 112 }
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