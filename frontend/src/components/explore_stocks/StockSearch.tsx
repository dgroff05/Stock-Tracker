
import type { Stock } from "../../types";
import { useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import "../explore_stocks/StockSearch.css";

interface StockSearchProps {
    stocks: Stock[];
    onStockSelect: (stock: Stock) => void;
}

function StockSearch({
    stocks,
    onStockSelect
}: StockSearchProps) {

    const [searchQuery, setSearchQuery] = useState("");

    // Filter stocks by ticker, company name, or sector
    const query = searchQuery.toLowerCase().trim();

    // find top 8 search results
    const filteredStocks = query
        ? stocks.filter((stock) => (
            stock.ticker.toLowerCase().includes(query) ||
            stock.companyName.toLowerCase().includes(query) ||
            stock.sector.toLowerCase().includes(query)
        )).slice(0, 8)
        : [];

    const hasSearchQuery = query.length > 0;

    // Clear search field
    const clearSearch = () => {
        setSearchQuery("");
    };

    // Handle stock selection
    const handleStockSelect = (stock: Stock) => {
        onStockSelect(stock);
        clearSearch();
    };

    return (
        <div className="stock-exploration-search">

            {/* Search Bar */}
            <div className="transactions-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search by ticker, company, or sector..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                {hasSearchQuery && (
                    <button
                        type="button"
                        className="search-clear-button"
                        onClick={clearSearch}
                        aria-label="Clear search"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Search Results */}
            {hasSearchQuery && (
                <div className="stock-search-results">

                    {filteredStocks.length > 0 ? (
                        <>
                            <div className="stock-search-results-header">
                                Search Results
                            </div>

                            {filteredStocks.map((stock) => (
                                <button
                                    key={stock.ticker}
                                    type="button"
                                    className="stock-search-result"
                                    onClick={() => handleStockSelect(stock)}
                                >
                                    <div className="stock-search-result-symbol">
                                        {stock.ticker}
                                    </div>

                                    <div className="stock-search-result-info">
                                        <span className="stock-search-result-name">
                                            {stock.companyName}
                                        </span>

                                        <span className="stock-search-result-sector">
                                            {stock.sector}
                                        </span>
                                    </div>

                                    <ArrowUpRight size={17} />
                                </button>
                            ))}
                        </>
                    ) : (
                        <div className="stock-search-no-results">
                            No matching stocks found.
                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default StockSearch;