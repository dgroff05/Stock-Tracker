/**
 * Declares the types used for frontend
 */

export interface Stock {
    ticker: string;
    companyName: string;
    shares: number;
    sector: string;
    industry: string;
    averageCost: number;
    currentPrice: number;
}

/**
 * Represents a stock's price at a particular point in time.
 *
 * We use this interface for the historical stock performance chart.
 */
export interface StockPricePoint {
    date: string;
    price: number;
}

export interface Transaction {
    id: number;
    ticker: string;
    type: "BUY" | "SELL";
    shares: number;
    price: number;
    date: string;
}

export interface PortfolioSummary {
    portfolioValue: number;
    totalInvested: number;
    gainLoss: number;
    gainLossPercentage: number;
    positions: number;
}