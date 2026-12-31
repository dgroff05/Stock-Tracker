import { useState } from "react";
import type { Stock } from "../../types";
import { ArrowUpDown, TrendingUp, TrendingDown, Letters, Search } from "lucide-react";
import { calculatePercentageReturn, calculateMarketValue, calculateUnrealizedGainLoss } from "../../utils/stockCalculations";
import "../portfolio/PositionsTable.css";

type SortColumn =
    | "ticker"
    | "shares"
    | "averageCost"
    | "currentPrice"
    | "marketValue"
    | "gainLoss"
    | "return";

type SortDirection = "asc" | "desc";

interface PositionsTableProps {
    stocks: Stock[];
}


function PositionsTable({
    stocks
}: PositionsTableProps) {

    // set default page size
    const [pageSize, setPageSize] = useState(25);

    // Tracks the current page. Pages start at 1.
    const [currentPage, setCurrentPage] = useState(1);

    // Controls what the table sorts by and which direction
    const [sortColumn, setSortColumn] = useState<SortColumn>("marketValue");
    const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

    // create state for the search field
    const [searchQuery, setSearchQuery] = useState("");

    // handles changing the 
    function handleSort(column: SortColumn) {

        if (sortColumn === column) {
            // Reverse the direction if clicking the same column.
            setSortDirection(
                sortDirection === "asc" ? "desc" : "asc"
            );
        } else {
            // Change the column being sorted.
            setSortColumn(column);
    
            // Text starts A-Z; numerical values start highest-first.
            setSortDirection(column === "ticker" ? "asc" : "desc");
        }
    
        setCurrentPage(1);
    }

    // Query for stock based on ticker or company name
    const filteredStocks = stocks.filter((stock) => {
        const query = searchQuery.toLowerCase().trim();
    
        return (
            stock.ticker.toLowerCase().includes(query) ||
            stock.companyName.toLowerCase().includes(query)
        );
    });


    /**
     * Sort holdings based on the given column.
     *
     * We create a copy first because JavaScript's sort()
     * modifies the original array.
     * 
     * Sorts on filtered stocks to allow sorting after a search
     */
    const sortedStocks = [...filteredStocks].sort((a, b) => {

        let comparison = 0;
    
        switch (sortColumn) {
            case "ticker":
                comparison = a.ticker.localeCompare(b.ticker);
                break;
    
            case "shares":
                comparison = a.shares - b.shares;
                break;
    
            case "averageCost":
                comparison = a.averageCost - b.averageCost;
                break;
    
            case "currentPrice":
                comparison = a.currentPrice - b.currentPrice;
                break;
    
            case "marketValue":
                comparison = calculateMarketValue(a) - calculateMarketValue(b);
                break;
    
            case "gainLoss":
                comparison =
                    calculateUnrealizedGainLoss(a) -
                    calculateUnrealizedGainLoss(b);
                break;
    
            case "return":
                comparison =
                    calculatePercentageReturn(a) -
                    calculatePercentageReturn(b);
                break;
        }
    
        return sortDirection === "asc" ? comparison : -comparison;
    });

    // Calculate how many pages are needed.
    const totalPages = Math.ceil(stocks.length / pageSize);

    // Determine which holdings belong on the current page.
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    // Only display the holdings belonging to the current page.
    const displayedStocks = sortedStocks.slice(startIndex, endIndex);

    return (
        <div className="positions-table-card">
            
            {/* Table Header */}
            <div className="positions-table-header">
                <div>
                    <h3>Your Positions</h3>
                    <p>Sort by column value with ascending or descending order or search for a specific ticker or company name.</p>
                </div>

                { /* Search Bar */}
                <div className="positions-search">
                    <Search size={16} />

                    <input
                        type="text"
                        placeholder="Search by ticker or company..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            {/* Component Heading */}
            <div>
                <span className="holdings-count">
                    {stocks.length} Positions
                </span>
            </div>

            {/* Column Headings */}
            <div className="detailed-holdings-header">
                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("ticker")}
                    title="Reverse sorting order"
                >
                    <span>STOCK</span>
                    <ArrowUpDown size={16}/>
                    <Letters size={16}/>
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("shares")}
                    title="Reverse sorting order"
                >
                    <span>SHARES</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("averageCost")}
                    title="Reverse sorting order"
                >
                    <span>AVERAGE COST</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("currentPrice")}
                    title="Reverse sorting order"
                >
                    <span>CURRENT PRICE</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("marketValue")}
                    title="Reverse sorting order"
                >
                    <span>MARKET VALUE</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("gainLoss")}
                    title="Reverse sorting order"
                >
                    <span>GAIN/LOSS</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="holdings-sort-button"
                    onClick={() => handleSort("return")}
                    title="Reverse sorting order"
                >
                    <span>RETURN</span>
                    <ArrowUpDown size={13} />
                </button>
            </div>

            {/* Display each stock */}
            <div className="holdings-list">
                {sortedStocks.length === 0 ? (
                    <div className="empty-table-message">
                        No stocks found.
                    </div>
                ) : (
                    <div>
                        {displayedStocks.map((stock) => {

                            // Calculate this stock's return.
                            const stockReturn = calculatePercentageReturn(stock);

                            // Calculate market value
                            const marketValue = calculateMarketValue(stock);

                            // Calculate unrealized gain/loss
                            const gainLoss = calculateUnrealizedGainLoss(stock);
                            // Boolean to determine positive or negative value
                            const isGain = gainLoss >= 0;

                            // Determine whether the stock has a positive return.
                            const isPositive = stockReturn >= 0;

                            return (
                                <div 
                                    key={stock.ticker}
                                    className="detailed-holding"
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

                                    {/* Amount of shares */}
                                    <div className="holding-shares">
                                        <span>
                                            {stock.shares}
                                        </span>
                                    </div>

                                    {/* Average Cost */}
                                    <div>
                                        <span>
                                            ${stock.averageCost.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Current Price */}
                                    <div>
                                        <span>
                                            ${stock.currentPrice.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Market Value */}
                                    <div>
                                        <span>
                                            ${marketValue.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Gain/Loss */}
                                    <div className={isGain ? "positive" : "negative"}>
                                        <span>
                                            {isGain ? "+" : "-"}
                                            ${Math.abs(gainLoss).toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Performance information */}
                                    <div className="holding-performance">

                                        {isPositive ? (
                                            <TrendingUp size={16} />
                                        ) : (
                                            <TrendingDown size={16} />
                                        )}

                                        <span className={isPositive ? "positive" : "negative"}>
                                            {isPositive ? "+" : ""}
                                            {stockReturn.toFixed(2)}%
                                        </span>

                                    </div>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
            
            {/* Pagination controls */}
            <div className="holdings-pagination">

                <select
                    className="pagination-page-size"
                    value={pageSize}
                    onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </select>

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

        </div>
    );

}

export default PositionsTable;