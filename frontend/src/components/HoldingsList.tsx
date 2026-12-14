
import type { Stock } from "../types";
import { TrendingUp, TrendingDown, ArrowUpDown } from "lucide-react";
import { useState } from "react";

/**
 * Defines the information HoldingsList expects from its parent.
 *
 * Props are similar to parameters passed into a Java method.
 */
interface HoldingsListProps {
    // Array of stocks currently owned by the user.
    stocks: Stock[];

    // Ticker symbol of the currently selected stock.
    selectedTicker: string;

    // Function called when the user selects a different stock.
    onSelectStock: (ticker: string) => void;
}

/**
 * Calculates the percentage return for an individual holding.
 *
 * Formula:
 * ((Current Price - Average Cost) / Average Cost) * 100
 *
 * We calculate this rather than storing it so that the result
 * always reflects the latest stock price and average cost.
 */
function calculateReturn(stock: Stock): number {
    const gainLoss = stock.currentPrice - stock.averageCost;

    return (gainLoss / stock.averageCost) * 100;
}

/**
 * Displays the user's holdings ranked by percentage performance.
 *
 * This component does not manage which stock is selected.
 * That responsibility belongs to the parent Portfolio component.
 */
function HoldingsList({
    stocks,
    selectedTicker,
    onSelectStock
}: HoldingsListProps) {

    // Number of holdings displayed on each page.
    const PAGE_SIZE = 10;

    // Tracks the current page. Pages start at 1.
    const [currentPage, setCurrentPage] = useState(1);

    // Controls whether we show the best or worst performers first.
    // true  = highest return first
    // false = lowest return first
    const [bestPerformersFirst, setBestPerformersFirst] = useState(true);

    /**
     * Sort holdings based on their percentage return.
     *
     * We create a copy first because JavaScript's sort()
     * modifies the original array.
     *
     * bestPerformersFirst:
     * true  = highest return to lowest
     * false = lowest return to highest
     */
    const sortedStocks = [...stocks].sort((a, b) => {

        if (bestPerformersFirst) {
            return calculateReturn(b) - calculateReturn(a);
        }

        return calculateReturn(a) - calculateReturn(b);
    });

    // Calculate how many pages are needed.
    const totalPages = Math.ceil(stocks.length / PAGE_SIZE);

    /**
     * Determine which holdings belong on the current page.
     *
     * Example:
     * PAGE_SIZE = 5
     * currentPage = 2
     *
     * startIndex = 5
     * endIndex = 10
     */
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;

    // Only display the holdings belonging to the current page.
    const displayedStocks = sortedStocks.slice(startIndex, endIndex);

    return (
        <div className="holdings-list-card">

            {/* Component heading */}
            <div className="holdings-list-header">
                <div>
                    <h3>Holdings</h3>
                    <p>Ranked by performance</p>
                </div>

                <span className="holdings-count">
                    {stocks.length} Positions
                </span>
            </div>

            {/* Column headings */}
            <div className="holdings-column-header">
                <span>STOCK</span>

                <button
                    className="holdings-sort-button"
                    onClick={() => {
                        setBestPerformersFirst(!bestPerformersFirst);
                        setCurrentPage(1);
                    }}
                    title="Reverse sorting order"
                >
                    <span>RETURN</span>
                    <ArrowUpDown size={13} />
                </button>
            </div>

            {/* Display each stock */}
            <div className="holdings-list">

                {displayedStocks.map((stock) => {

                    // Calculate this stock's return.
                    const stockReturn = calculateReturn(stock);

                    // Determine whether this stock is currently selected.
                    const isSelected = stock.ticker === selectedTicker;

                    // Determine whether the stock has a positive return.
                    const isPositive = stockReturn >= 0;

                    return (
                        <button
                            key={stock.ticker}
                            className={`holding-item ${isSelected ? "selected" : ""}`}
                            onClick={() => onSelectStock(stock.ticker)}
                        >

                            {/* Stock identification */}
                            <div className="holding-stock-info">
                                <span className="holding-ticker">
                                    {stock.ticker}
                                </span>

                                <span className="holding-company">
                                    {stock.companyName}
                                </span>
                            </div>

                            {/* Performance information */}
                            <div className="holding-performance">

                                {isPositive ? (
                                    <TrendingUp size={16} />
                                ) : (
                                    <TrendingDown size={16} />
                                )}

                                <span>
                                    {isPositive ? "+" : ""}
                                    {stockReturn.toFixed(2)}%
                                </span>

                            </div>

                        </button>
                    );
                })}

                {/* Display a message when there are no holdings. */}
                {stocks.length === 0 && (
                    <p className="empty-holdings">
                        You don't have any holdings yet.
                    </p>
                )}

            </div>

            {/* Pagination controls */}
            {totalPages > 1 && (
                <div className="holdings-pagination">

                    <span className="pagination-info">
                        Showing {startIndex + 1}–{Math.min(endIndex, stocks.length)}
                        {" "}of {stocks.length}
                    </span>

                    <div className="pagination-buttons">

                        <button
                            className="pagination-button"
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>

                        <span className="pagination-page">
                            {currentPage} / {totalPages}
                        </span>

                        <button
                            className="pagination-button"
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
}

export default HoldingsList;
