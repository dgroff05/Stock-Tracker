
import type { Stock } from "../types";



/** -------------------------------------
 * Stock Calculations
 * ------------------------------------- */

/**
 * Calculates the total cost basis of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Total amount invested in the currently held shares.
 */
export function calculateCostBasis(stock: Stock): number {
    return stock.shares * stock.averageCost;
}

/**
 * Calculates the current market value of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Current total market value.
 */
export function calculateMarketValue(stock: Stock): number {
    return stock.shares * stock.currentPrice;
}

/**
 * Calculates the unrealized gain or loss of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Unrealized gain or loss in dollars.
 */
export function calculateUnrealizedGainLoss(stock: Stock): number {
    return calculateMarketValue(stock) - calculateCostBasis(stock);
}

/**
 * Calculates the percentage return of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Percentage gain or loss relative to cost basis.
 */
export function calculatePercentageReturn(stock: Stock): number {
    const totalCost = calculateCostBasis(stock);

    if (totalCost === 0) {
        return 0;
    }

    return (calculateUnrealizedGainLoss(stock) / totalCost) * 100;
}


/** -------------------------------------
 * Portfolio Calculations
 * ------------------------------------- */

/**
 * Calculates the market value for each stock and sums the value.
 * @param stocks list of stock objects
 * @returns the total market value for the portfolio
 */
export function calculateTotalMarketValue(
    stocks: Stock[]
): number {
    return stocks
    .reduce((acc, stock) => acc + calculateMarketValue(stock), 0);
}

/**
 * Calculates the total amount invested in the portfolio.
 * @param stocks list of stock objects
 * @returns a dollar amount
 */
export function calculateTotalInvested(
    stocks: Stock[]
): number {
    return stocks
    .reduce((acc, stock) => acc + calculateCostBasis(stock), 0)
}

/**
 * Calculates the total gain/loss of every stock and sums it.
 * @param stocks list of Stock objects
 * @returns a dollar mount
 */
export function calculateTotalGainLoss(
    stocks: Stock[]
): number {
    return stocks
    .reduce((acc, stock) => acc + calculateUnrealizedGainLoss(stock), 0)
}

/**
 * Calculates the total percentage growth of the portfolio.
 * @param stocks list of stock objects
 * @returns overall portfolio's gain/loss relative to total cost basis.
 */
export function calculatePortfolioReturn(
    stocks: Stock[]
): number {
    if (stocks.length === 0) {
        return 0;
    }

    return (calculateTotalGainLoss(stocks) / calculateTotalInvested(stocks)) * 100;
}

/**
 * Calculates the average return for a stock in the portfolio.
 * @param stocks list of stock objects
 * @returns returns a percentage value
 */
export function calculateAveragePositionReturn(
    stocks: Stock[]
): number {
    if (stocks.length === 0) {
        return 0;
    }

    return (stocks
    .reduce((acc, stock) => acc + calculatePercentageReturn(stock), 0)) / stocks.length;
}

/**
 * Gets the holding with the highest market value (shares * current price).
 * @param stocks list of stock objects
 * @returns the Stock object with the highest current value
 */
export function getLargestPosition(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks
    .reduce((acc, stock) => calculateMarketValue(acc) < calculateMarketValue(stock)? stock: acc, stocks[0]);
}

/**
 * Gets the stock with the highest growth return percentage.
 * @param stocks list of stock objects
 * @returns the stock with the highest growth percentage
 */
export function getBestPerformer(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks
    .reduce((acc, stock) => calculatePercentageReturn(acc) < calculatePercentageReturn(stock)? stock: acc, stocks[0]);
}

/**
 * Gets the stock with the lowest return percentage.
 * @param stocks list of stock objects
 * @returns the stock with the worst return percentage
 */
export function getWorstPerformer(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks
    .reduce((acc, stock) => calculatePercentageReturn(acc) > calculatePercentageReturn(stock)? stock: acc, stocks[0]); 
}