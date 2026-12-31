import StockSearch from "../components/explore_stocks/StockSearch";
import MarketOverview from "../components/explore_stocks/MarketOverview";
import MarketMovers from "../components/explore_stocks/MarketMovers";
import { stocks } from "../data/mockData";


function ExploreStocks() {

    return (
        <div className="explore-stocks-page">
            <StockSearch
                stocks={stocks}
                onStockSelect={(stock) => {
                    console.log("Selected stock:", stock);
                }}
            />

            <MarketOverview />

            <MarketMovers />


        </div>
    );
}

export default ExploreStocks;