

import { useState } from "react";
import "../explore_stocks/MarketMovers.css"; 

import type { 
    MarketMoversData,
    MarketMoverCategory
 } from "../../types/marketMovers";

interface MarketMoversProps {
    data: MarketMoversData;
}

function MarketMovers({
    data
}: MarketMoversProps) {

    // Available market mover categories
    const categories: MarketMoverCategory[] = [
        "Top Gainers",
        "Top Losers",
        "Most Active"
    ];

    // create state for which market mover is selected
    const [marketMover, setMarketMover] =
        useState<MarketMoverCategory>("Top Gainers");

    // get data corresponding to selected market mover
    const displayedData =
    marketMover === "Top Gainers"
        ? data.topGainers
        : marketMover === "Top Losers"
            ? data.topLosers
            : data.mostActive;


    return (
        <div className="market-movers-card">
            <h3>Market Movers</h3>

            {/* Navigation */}
            <div className="market-movers-navigation">
                {/* create a button for each category */}
                {categories.map((category) => (
                    <button
                        key={category}
                        className={marketMover === category ? "active" : ""}
                        onClick={() => setMarketMover(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Selected Market Mover */}
            <div className="market-mover">
                <h3>{marketMover}</h3>

                <p>
                    {marketMover === "Top Gainers" &&
                        "Stocks with the largest percentage increases."}

                    {marketMover === "Top Losers" &&
                        "Stocks with the largest percentage decreases."}

                    {marketMover === "Most Active" &&
                        "Stocks with the highest trading volume."}
                </p>
            </div>

            {/* Market Movers Table */}
            <div className="market-movers-table">
                {/* Table Headers */}
                <div className="market-movers-table-headers">

                    <span>TICKER</span>

                    <span>COMPANY</span>

                    <span>PRICE</span>

                    <span>CHANGE %</span>

                    <span>VOLUME</span>

                </div>
                
                {/* Table Data */}
                <div className="market-movers-table-data">
                    {(displayedData.length === 0) ? 
                        <div className="empty-table-message">
                            <p>No data available at this time.</p>
                        </div>
                        :
                        // Only grab top 5 results
                        displayedData.slice(0, 5).map((stock) =>
                            <div key={stock.ticker}>
                                <span>{stock.ticker}</span>

                                <span>{stock.companyName}</span>

                                <span>${stock.price.toFixed(2)}</span>

                                <span className={stock.changePercentage >= 0 ? "positive" : "negative"}>
                                    {stock.changePercentage >= 0 ? "+" : ""}
                                    {stock.changePercentage.toFixed(2)}%
                                </span>

                                <span>{stock.volume.toLocaleString()}</span>
                            </div>
                            )
                    }
                </div>
            </div>
        </div>
    );
}

export default MarketMovers;