
import type {
    Stock,
    HistoricalStockPoint,
    Transaction,
    Sector
} from "../types";

/** -------------------------------------
 * Stock Calculations
 * ------------------------------------- */

/**
 * Calculates the total cost basis of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Total amount invested in the currently held shares.
 */
export function calculateCostBasis(
    stock: Stock
): number {
    return stock.shares * stock.averageCost;
}

/**
 * Calculates the current market value of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Current total market value.
 */
export function calculateMarketValue(
    stock: Stock
): number {
    return stock.shares * stock.currentPrice;
}

/**
 * Calculates the unrealized gain or loss of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Unrealized gain or loss in dollars.
 */
export function calculateUnrealizedGainLoss(
    stock: Stock
): number {
    return calculateMarketValue(stock) - calculateCostBasis(stock);
}

/**
 * Calculates the percentage return of a stock holding.
 * @param stock Stock holding to calculate.
 * @returns Percentage gain or loss relative to cost basis.
 */
export function calculatePercentageReturn(
    stock: Stock
): number {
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
 * Calculates the total market value of all stock holdings.
 * @param stocks List of stock objects.
 * @returns Total market value of the portfolio's stock holdings.
 */
export function calculateTotalMarketValue(
    stocks: Stock[]
): number {
    return stocks.reduce(
        (total, stock) => total + calculateMarketValue(stock),
        0
    );
}

/**
 * Calculates the total cost basis of all current stock holdings.
 * @param stocks List of stock objects.
 * @returns Total cost basis in dollars.
 */
export function calculateTotalInvested(
    stocks: Stock[]
): number {
    return stocks.reduce(
        (total, stock) => total + calculateCostBasis(stock),
        0
    );
}

/**
 * Calculates the total unrealized gain or loss across all holdings.
 * @param stocks List of stock objects.
 * @returns Total unrealized gain or loss in dollars.
 */
export function calculateTotalGainLoss(
    stocks: Stock[]
): number {
    return stocks.reduce(
        (total, stock) => total + calculateUnrealizedGainLoss(stock),
        0
    );
}

/**
 * Calculates the portfolio return relative to the cost basis
 * of its current stock holdings.
 * @param stocks List of stock objects.
 * @returns Portfolio return as a percentage.
 */
export function calculatePortfolioReturn(
    stocks: Stock[]
): number {
    const totalInvested = calculateTotalInvested(stocks);

    if (totalInvested === 0) {
        return 0;
    }

    return (calculateTotalGainLoss(stocks) / totalInvested) * 100;
}

/**
 * Calculates the average percentage return across all positions.
 * Each stock position receives equal weight.
 * @param stocks List of stock objects.
 * @returns Average position return as a percentage.
 */
export function calculateAveragePositionReturn(
    stocks: Stock[]
): number {
    if (stocks.length === 0) {
        return 0;
    }

    const totalReturn = stocks.reduce(
        (total, stock) => total + calculatePercentageReturn(stock),
        0
    );

    return totalReturn / stocks.length;
}

/**
 * Gets the holding with the highest current market value.
 * @param stocks List of stock objects.
 * @returns The Stock object with the highest market value.
 */
export function getLargestPosition(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks.reduce((largest, stock) =>
        calculateMarketValue(stock) > calculateMarketValue(largest)
            ? stock
            : largest
    );
}

/**
 * Gets the stock with the highest percentage return.
 * @param stocks List of stock objects.
 * @returns The best-performing stock.
 */
export function getBestPerformer(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks.reduce((best, stock) =>
        calculatePercentageReturn(stock) > calculatePercentageReturn(best)
            ? stock
            : best
    );
}

/**
 * Gets the stock with the lowest percentage return.
 * @param stocks List of stock objects.
 * @returns The worst-performing stock.
 */
export function getWorstPerformer(
    stocks: Stock[]
): Stock | undefined {
    if (stocks.length === 0) {
        return undefined;
    }

    return stocks.reduce((worst, stock) =>
        calculatePercentageReturn(stock) < calculatePercentageReturn(worst)
            ? stock
            : worst
    );
}

/**
 * Calculates the total market value of the portfolio's stock holdings.
 * Kept as an alias for compatibility with existing components.
 * @param stocks List of stock objects.
 * @returns Total market value.
 */
export function calculatePortfolioValue(stocks: Stock[]): number {
    return calculateTotalMarketValue(stocks);
}


/** -------------------------------------
 * Diversification Calculations
 * ------------------------------------- */

/**
 * Finds the number of unique sectors represented in the portfolio.
 * @param stocks List of stock objects.
 * @returns Number of different sectors.
 */
export function numberOfSectors(
    stocks: Stock[]
): number {
    const sectors = new Set(
        stocks.map(stock => stock.sector).filter(sector => sector.trim() !== "")
    );

    return sectors.size;
}

/**
 * Calculates the percentage of the portfolio occupied by its
 * largest individual stock holding.
 * @param stocks List of stock objects.
 * @returns Largest position as a percentage of total market value.
 */
export function calculateLargestPositionPercentage(
    stocks: Stock[]
): number {
    const totalMarketValue = calculateTotalMarketValue(stocks);

    if (totalMarketValue === 0) {
        return 0;
    }

    const largestPosition = stocks.reduce(
        (largest, stock) =>
            Math.max(largest, calculateMarketValue(stock)),
        0
    );

    return (largestPosition / totalMarketValue) * 100;
}

/**
 * Calculates the percentage of the portfolio occupied by its
 * five largest stock holdings.
 * @param stocks List of stock objects.
 * @returns Top-five concentration as a percentage of total market value.
 */
export function calculateTop5HoldingConcentration(
    stocks: Stock[]
): number {
    const totalMarketValue = calculateTotalMarketValue(stocks);

    if (totalMarketValue === 0) {
        return 0;
    }

    const topFiveValue = [...stocks]
        .sort(
            (a, b) => calculateMarketValue(b) - calculateMarketValue(a)
        )
        .slice(0, 5)
        .reduce(
            (total, stock) => total + calculateMarketValue(stock),
            0
        );

    return (topFiveValue / totalMarketValue) * 100;
}

/**
 * Finds all of the sectors from the stocks and calculates each sectors market value.
 * @param stocks list of stocks in the portfolio
 * @returns an array containing a list of {sector type, market value}
 */
export function calculateSectorAllocation(
    stocks: Stock[]
): Sector[] {
    const sectorMap = new Map<string, number>();

    stocks.forEach(stock => {
        const sector = stock.sector;
        const marketValue = calculateMarketValue(stock);

        // Check whether this sector already exists.
        if (sectorMap.has(sector)) {
            sectorMap.set(
                sector,
                sectorMap.get(sector)! + marketValue
            );
        } else {
            // Add a new sector.
            sectorMap.set(sector, marketValue);
        }
    });

    // Convert the Map into the array format Recharts expects.
    return Array.from(sectorMap, ([type, marketValue]) => ({
        type,
        marketValue
    }));
}

/**
 * Calculates the percentage of the portfolio that is represented by the largest sector.
 * @param stocks the list of stocks in the portfolio
 * @returns a percentage
 */
export function calculateLargestSectorPercentage(
    stocks: Stock[]
): number {
    const totalMarketValue = calculateTotalMarketValue(stocks);

    // empty portfolio check
    if (totalMarketValue === 0) {
        return 0;
    }

    // get sector allocation
    const sectors = calculateSectorAllocation(stocks);

    // find largest sector
    const largestSector = sectors.reduce(
        (largest, sector) =>
            Math.max(largest, sector.marketValue),
        0
    );

    return (largestSector / totalMarketValue) * 100;
}

/**
 * Calculates herfindahl index which measures how concentrated the portfolio is across its holdings.
 * 
 * It works by:
 * 1. Calculating each stock's percentage of the portfolio.
 * 2. Squaring each percentage (expressed as a decimal).
 * 3. Adding the squared percentages together.
 * 
 * A higher result means the portfolio is more concentrated.
 * @param stocks the list of stocks in the portfolio
 * @returns the herfindahl index
 */
export function calculateHerfindahlIndex(
    stocks: Stock[]
): number {
    const totalMarketValue = calculateTotalMarketValue(stocks);

    // empty portfolio check
    if (totalMarketValue === 0) {
        return 0;
    }

    return stocks.reduce((acc, stock) => {
        const weight = calculateMarketValue(stock) / totalMarketValue;
    
        return acc + Math.pow(weight, 2);
    }, 0);
}

/** -------------------------------------
 * Historical Portfolio Calculations
 * ------------------------------------- */

/**
 * Calculates the percentage return between consecutive
 * historical portfolio equity observations.
 *
 * @param historicalEquity Historical portfolio equity organized by date.
 * @returns Map containing each date and its percentage return.
 */
export function calculateHistoricalPortfolioReturns(
    historicalEquity: Map<string, number>
): Map<string, number> {
    const returns = new Map<string, number>();
    const entries = Array.from(historicalEquity.entries());

    for (let i = 1; i < entries.length; i++) {
        const [date, currentValue] = entries[i];
        const previousValue = entries[i - 1][1];

        if (previousValue === 0) {
            returns.set(date, 0);
            continue;
        }

        const percentageReturn =
            ((currentValue - previousValue) / previousValue) * 100;

        returns.set(date, percentageReturn);
    }

    return returns;
}

/**
 * Calculates the historical market value of stock holdings
 * for each requested date.
 *
 * @param stockHistory Historical price and share data organized by ticker.
 * @param dates Dates to calculate portfolio values for.
 * @returns Map containing each date and its total stock market value.
 */
export function calculateHistoricalPortfolioValues(
    stockHistory: Record<string, HistoricalStockPoint[]>,
    dates: string[]
): Map<string, number> {
    const historicalValues = new Map<string, number>();

    dates.forEach(date => {
        let totalValue = 0;

        Object.values(stockHistory).forEach(stockPoints => {
            const point = stockPoints.find(
                stockPoint => stockPoint.date === date
            );

            if (point) {
                totalValue += point.price * point.shares;
            }
        });

        historicalValues.set(date, totalValue);
    });

    return historicalValues;
}

/**
 * Calculates the cash balance at each historical date.
 *
 * BUY transactions reduce cash.
 * SELL transactions increase cash.
 *
 * Dates are expected to use ISO format (YYYY-MM-DD).
 *
 * @param openingCashBalance Cash available before the historical period.
 * @param transactions Portfolio transactions.
 * @param dates Dates to calculate balances for.
 * @returns Map containing each date and its cash balance.
 */
export function calculateHistoricalCashBalances(
    openingCashBalance: number,
    transactions: Transaction[],
    dates: string[]
): Map<string, number> {
    const historicalCashBalances = new Map<string, number>();

    dates.forEach(date => {
        const cashBalance = transactions
            .filter(transaction => transaction.date <= date)
            .reduce((balance, transaction) => {
                const transactionValue =
                    transaction.shares * transaction.price;

                return transaction.type === "BUY"
                    ? balance - transactionValue
                    : balance + transactionValue;
            }, openingCashBalance);

        historicalCashBalances.set(date, cashBalance);
    });

    return historicalCashBalances;
}

/**
 * Calculates total historical portfolio equity for each date.
 *
 * Portfolio equity = stock market value + cash balance.
 *
 * @param stockHistory Historical price and share data organized by ticker.
 * @param openingCashBalance Cash available before the historical period.
 * @param transactions Portfolio transactions.
 * @param dates Dates to calculate equity for.
 * @returns Map containing each date and total portfolio equity.
 */
export function calculateHistoricalPortfolioEquity(
    stockHistory: Record<string, HistoricalStockPoint[]>,
    openingCashBalance: number,
    transactions: Transaction[],
    dates: string[]
): Map<string, number> {
    const stockValues = calculateHistoricalPortfolioValues(
        stockHistory,
        dates
    );

    const cashBalances = calculateHistoricalCashBalances(
        openingCashBalance,
        transactions,
        dates
    );

    const historicalEquity = new Map<string, number>();

    dates.forEach(date => {
        const stockValue = stockValues.get(date) ?? 0;
        const cashBalance = cashBalances.get(date) ?? 0;

        historicalEquity.set(date, stockValue + cashBalance);
    });

    return historicalEquity;
}

/**
 * Calculates the drawdown of the portfolio at specific dates.
 * @param historicalEquity Historical portfolio equity organized by date.
 * @returns 
 */
export function calculateHistoricalDrawdowns(
    historicalEquity: Map<string, number>
): Map<string, number> {

    const drawdowns = new Map<string, number>();
    let peak = 0;

    historicalEquity.forEach((value, date) => {
        peak = Math.max(peak, value);

        const drawdown = peak > 0
            ? ((value - peak) / peak) * 100
            : 0;

        drawdowns.set(date, drawdown);
    });

    return drawdowns;
}

/** -------------------------------------
 * Risk Calculations
 * ------------------------------------- */

/**
* Calculates portfolio volatility using the standard deviation
* of historical portfolio returns.
*
* Higher volatility indicates larger fluctuations in returns.
* Lower volatility indicates more consistent returns.
*
* @param historicalReturns Historical portfolio returns as percentages.
* @returns Standard deviation of historical returns.
*/
export function calculatePortfolioVolatility(
    historicalReturns: Map<string, number>
): number {
    const returns = Array.from(historicalReturns.values());

    if (returns.length < 2) {
        return 0;
    }

    const average =
        returns.reduce((total, value) => total + value, 0) / returns.length;

    const squaredDifferences = returns.reduce(
        (total, value) => total + Math.pow(value - average, 2),
        0
    );

    return Math.sqrt(squaredDifferences / (returns.length - 1));
}

/**
 * Measures the largest percentage decline from a previous portfolio peak to a subsequent low.
 * For example, if the portfolio reaches $30,000 and later falls to $27,000 before recovering, its drawdown is 10%.
 * 
 * Tracks the highest value seen so far and compares each subsequent value against that peak.
 * 
 * @param historicalEquity Historical portfolio equity organized by date.  
 * @returns the max drawdown
 */
export function calculateMaximumDrawdown(
    historicalEquity: Map<string, number>
): number {
    const values = Array.from(historicalEquity.values());

    if (values.length < 2) {
        return 0;
    }

    let peak = values[0];
    let maxDrawdown = 0;

    values.forEach(value => {
        if (value > peak) {
            peak = value;
        }

        if (peak > 0) {
            const drawdown = ((peak - value) / peak) * 100;

            maxDrawdown = Math.max(maxDrawdown, drawdown);
        }
    });

    return maxDrawdown;
}

/** -------------------------------------
 * Trading Activity Calculations
 * ------------------------------------- */

/**
 * Calculates a summary of the user's trading activity.
 *
 * Transaction values are calculated using shares multiplied by
 * the transaction price.
 *
 * @param transactions List of transactions.
 * @returns Trading activity counts and dollar volumes.
 */
export function calculateTradingActivitySummary(
    transactions: Transaction[]
) {
    const buys = transactions.filter(
        transaction => transaction.type === "BUY"
    );

    const sells = transactions.filter(
        transaction => transaction.type === "SELL"
    );

    const totalBuyValue = buys.reduce(
        (total, transaction) =>
            total + transaction.shares * transaction.price,
        0
    );

    const totalSellValue = sells.reduce(
        (total, transaction) =>
            total + transaction.shares * transaction.price,
        0
    );

    return {
        totalTransactions: transactions.length,
        buyTransactions: buys.length,
        sellTransactions: sells.length,
        totalBuyValue,
        totalSellValue
    };
}

/**
 * Groups trading activity by calendar month.
 *
 * Buy and sell values represent the total dollar value of
 * transactions during that month.
 *
 * @param transactions List of transactions.
 * @returns Monthly buy and sell activity for charting.
 */
export function calculateMonthlyTradingActivity(
    transactions: Transaction[]
) {
    const monthlyActivity = new Map<
        string,
        {
            month: string;
            buyValue: number;
            sellValue: number;
            buyCount: number;
            sellCount: number;
        }
    >();

    transactions.forEach(transaction => {
        const monthKey = transaction.date.slice(0, 7);

        if (!monthlyActivity.has(monthKey)) {
            const monthLabel = new Intl.DateTimeFormat("en-US", {
                month: "short",
                year: "numeric"
            }).format(new Date(`${monthKey}-01T12:00:00`));

            monthlyActivity.set(monthKey, {
                month: monthLabel,
                buyValue: 0,
                sellValue: 0,
                buyCount: 0,
                sellCount: 0
            });
        }

        const activity = monthlyActivity.get(monthKey)!;
        const transactionValue = transaction.shares * transaction.price;

        if (transaction.type === "BUY") {
            activity.buyValue += transactionValue;
            activity.buyCount++;
        } else {
            activity.sellValue += transactionValue;
            activity.sellCount++;
        }
    });

    return Array.from(monthlyActivity.entries())
        .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
        .map(([, activity]) => activity);
}

/**
 * Finds the biggest BUY transaction based on market value at sale/purchase time
 * @param transactions list of user transactions
 * @returns a transaction list of the biggest buys
 */
export function getBiggestBuy(transactions: Transaction[]) {
    return transactions
        .filter(transaction => transaction.type === "BUY")
        .reduce<Transaction | null>((biggest, current) => {
            if (
                biggest === null ||
                current.shares * current.price >
                biggest.shares * biggest.price
            ) {
                return current;
            }

            return biggest;
        }, null);
}

/**
 * Finds the biggest SELL transaction based on market value at sale/purchase time
 * @param transactions list of user transactions
 * @returns a transaction list of the biggest sales
 */
export function getBiggestSell(transactions: Transaction[]) {
    return transactions
        .filter(transaction => transaction.type === "SELL")
        .reduce<Transaction | null>((biggest, current) => {
            if (
                biggest === null ||
                current.shares * current.price <
                biggest.shares * biggest.price
            ) {
                return current;
            }

            return biggest;
        }, null);
}