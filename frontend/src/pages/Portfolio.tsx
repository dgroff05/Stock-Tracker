
import { useState } from "react";

import HoldingsList from "../components/HoldingsList";

import { stocks } from "../data/mockData";

/**
 * Portfolio page
 *
 * This component acts as the parent for the different
 * sections of the Portfolio page.
 *
 * It manages the selected stock and passes that information
 * down to child components through props.
 */
function Portfolio() {

    /**
     * Tracks which stock the user currently has selected.
     *
     * We use the first stock in our mock data as the default.
     *
     * The || "" provides a fallback in case the stocks array
     * is empty.
     */
    const [selectedTicker, setSelectedTicker] = useState(
        stocks[0]?.ticker || ""
    );

    /**
     * Find the complete Stock object matching the selected ticker.
     *
     * find() returns the first matching object, or undefined
     * if no matching stock exists.
     */
    const selectedStock = stocks.find(
        (stock) => stock.ticker === selectedTicker
    );

    return (
        <div className="portfolio-page">

            {/* Page heading */}
            <div className="portfolio-page-header">
                <div>
                    <h2>Portfolio</h2>
                    <p>Manage and monitor your investments.</p>
                </div>
            </div>

            {/* Main Portfolio content */}
            <div className="portfolio-layout">

                {/* Left column: holdings list */}
                <div className="portfolio-holdings">
                    <HoldingsList
                        stocks={stocks}
                        selectedTicker={selectedTicker}
                        onSelectStock={setSelectedTicker}
                    />
                </div>

                {/* Right column: selected stock details */}
                <div className="portfolio-details">

                    {selectedStock ? (
                        <div className="portfolio-placeholder">
                            <span className="selected-stock-ticker">
                                {selectedStock.ticker}
                            </span>

                            <h3>{selectedStock.companyName}</h3>

                            <p>
                                Current Price: $
                                {selectedStock.currentPrice.toFixed(2)}
                            </p>

                            <p>
                                {selectedStock.shares} shares owned
                            </p>

                            <p>
                                Average Cost: $
                                {selectedStock.averageCost.toFixed(2)}
                            </p>
                        </div>
                    ) : (
                        <div className="portfolio-placeholder">
                            <h3>No stock selected</h3>
                            <p>Add a holding to get started.</p>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}

export default Portfolio;
