
import { useState } from "react";

import HoldingsList from "../components/portfolio/HoldingsList";
import StockPerformanceChart from "../components/portfolio/StockPerformanceChart";
import PortfolioAllocation from "../components/portfolio/PortfolioAllocation";
import PortfolioSummary from "../components/portfolio/PortfolioSummary";
import PositionsTable from "../components/portfolio/PositionsTable";

import {
    stocks,
    stockHistory
} from "../data/mockData";
import { ShoppingCartPlus, Tag } from "lucide-react";

import "../components/portfolio/Portfolio.css";

/**
 * Portfolio page
 *
 * Coordinates the holdings list, selected stock chart,
 * and overall portfolio allocation.
 */
function Portfolio() {

    // Tracks the currently selected stock.
    const [selectedTicker, setSelectedTicker] = useState(
        stocks[0]?.ticker || ""
    );

    // Find the selected Stock object.
    const selectedStock = stocks.find(
        (stock) => stock.ticker === selectedTicker
    );

    /**
     * Look up historical price data using the selected ticker.
     *
     * The fallback empty array prevents the chart from receiving
     * undefined if historical data is unavailable.
     */
    const selectedPriceHistory =
        stockHistory[selectedTicker] || [];

    return (
        <div className="portfolio-page">

            {/* Page heading */}
            <div className="portfolio-page-header">
                
                <div>
                    <h2>Portfolio</h2>
                    <p>Manage and monitor your investments.</p>
                </div>

                <div className="portfolio-actions">
                    <button
                        className="buy-button"
                        title="Buy new stocks."
                    >
                        <ShoppingCartPlus size={16}/>
                        <span>BUY</span>
                    </button>

                    <button
                        className="sell-button"
                        title="Sell owned stocks."
                    >
                        <Tag size={16}/>
                        <span>SELL</span>
                    </button>
                </div>
            </div>

            {/* Portfolio Summary section */}
            <PortfolioSummary stocks={stocks}/>

            {/* Main Portfolio content */}
            <div className="portfolio-layout">

                {/* Left: holdings list */}
                <div className="portfolio-holdings">

                    <HoldingsList
                        stocks={stocks}
                        selectedTicker={selectedTicker}
                        onSelectStock={setSelectedTicker}
                    />

                </div>

                {/* Right: charts */}
                <div className="portfolio-charts">

                    {/* Selected stock performance */}
                    <div className="portfolio-chart-panel">

                        {selectedStock ? (
                            <StockPerformanceChart
                                stock={selectedStock}
                                priceHistory={selectedPriceHistory}
                            />
                        ) : (
                            <div className="portfolio-placeholder">
                                <h3>No stock selected</h3>
                                <p>Select a holding to view its performance.</p>
                            </div>
                        )}

                    </div>

                    {/* Overall portfolio allocation */}
                    <div className="portfolio-chart-panel">

                        <PortfolioAllocation
                            stocks={stocks}
                        />

                    </div>

                </div>

            </div>
            
            {/* Detailed Holdings List */}
            <div>
                <PositionsTable
                    stocks={stocks}
                />
            </div>

        </div>
    );
}

export default Portfolio;
