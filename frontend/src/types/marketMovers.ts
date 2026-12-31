

/**
 * Stock information formatted for our frontend.
 */
export interface MarketMoverStock {
    ticker: string;
    companyName: string;
    price: number;
    change: number;
    changePercentage: number;
    volume: number;
}

/**
 * Market mover categories.
 */
export type MarketMoverCategory =
    | "Top Gainers"
    | "Top Losers"
    | "Most Active";

/**
 * Normalized market mover response.
 */
export interface MarketMoversData {
    topGainers: MarketMoverStock[];
    topLosers: MarketMoverStock[];
    mostActive: MarketMoverStock[];
}

/**
 * Individual stock returned by Alpha Vantage's
 * TOP_GAINERS_LOSERS endpoint.
 */
export interface AlphaVantageMarketMover {
    ticker: string;
    price: string;
    change_amount: string;
    change_percentage: string;
    volume: string;
}

/**
 * Complete response from Alpha Vantage.
 */
export interface AlphaVantageMarketMoversResponse {
    metadata: string;
    last_updated: string;
    top_gainers: AlphaVantageMarketMover[];
    top_losers: AlphaVantageMarketMover[];
    most_actively_traded: AlphaVantageMarketMover[];
}
