import type {
    AlphaVantageMarketMover,
    MarketMoverStock
} from "../types/marketMovers";

/**
 * Converts an Alpha Vantage market mover into our frontend format.
 */
export function formatMarketMover(
    stock: AlphaVantageMarketMover
): MarketMoverStock {

    return {
        ticker: stock.ticker,
        companyName: stock.ticker, // Replace when company names are available
        price: Number(stock.price.replace(/[$,]/g, "")),
        change: Number(stock.change_amount.replace(/[$,]/g, "")),
        changePercentage: Number(
            stock.change_percentage.replace(/[%,$]/g, "")
        ),
        volume: Number(stock.volume.replace(/,/g, ""))
    };
}