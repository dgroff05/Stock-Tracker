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
 * Represents a stock's price and shares at a particular point in time.
 *
 * We use this interface for the historical stock performance chart.
 */
export interface HistoricalStockPoint {
    date: string;
    price: number;
    shares: number;
}

// Create new Sector type to help store data
export interface Sector {
    type: string;
    marketValue: number;
}

// create transaction type to represent transactions
export interface Transaction {
    id: number;
    ticker: string;
    type: "BUY" | "SELL";
    shares: number;
    price: number;
    date: string;
}

// type to represent portfolio statistics
export interface PortfolioSummary {
    portfolioValue: number;
    totalInvested: number;
    gainLoss: number;
    gainLossPercentage: number;
    positions: number;
}