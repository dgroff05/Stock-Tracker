import StockSearch from "../components/explore_stocks/StockSearch";
import MarketOverview from "../components/explore_stocks/MarketOverview";
import MarketMovers from "../components/explore_stocks/MarketMovers";
import { stocks } from "../data/mockData";
import { useState, useEffect } from "react";
import type { MarketMoversData } from "../types/marketMovers";
import "../components/explore_stocks/ExlporeStocks.css";


function ExploreStocks() {

    // state to manage market movers data
    const [marketMoversData, setMarketMoversData] = useState<MarketMoversData | null>(null);

    // states to handle backend loading and error handling
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMarketMovers = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/market/movers"
                );
    
                if (!response.ok) {
                    throw new Error("Failed to fetch market movers");
                }
    
                const data: MarketMoversData = await response.json();
                console.log("Market movers response:", data);
    
                setMarketMoversData(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong"
                );
            } finally {
                setLoading(false);
            }
        };
    
        fetchMarketMovers();
    }, []);

    return (
        <div className="explore-stocks-page">
            <StockSearch
                stocks={stocks}
                onStockSelect={(stock) => {
                    console.log("Selected stock:", stock);
                }}
            />

            <MarketOverview />

            {loading && <p>Loading market movers...</p>}

            {error && <p>{error}</p>}

            {marketMoversData && (
                <MarketMovers data={marketMoversData} />
            )}


        </div>
    );
}

export default ExploreStocks;