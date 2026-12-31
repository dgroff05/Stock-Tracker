
import SectorAllocation from "../components/SectorAllocation";
import HistoricalPortfolioChart from "../components/HistoricalPortfolioChart";

import {
    stocks,
    stockHistory,
    openingCashBalance,
    transactions
} from "../data/mockData";

import {
    calculateHistoricalPortfolioEquity,
    calculatePortfolioReturn
} from "../utils/stockCalculations";
import RiskDiversification from "../components/RiskDiversification";
import TradingActivity from "../components/TradingActivity";

import "../css/Analytics.css";

function Analytics() {

    // Collect all unique historical dates
    const dates = Array.from(
        new Set(
            Object.values(stockHistory)
                .flat()
                .map(point => point.date)
        )
    ).sort();

    // Calculate historical portfolio equity
    const historicalEquity = calculateHistoricalPortfolioEquity(
        stockHistory,
        openingCashBalance,
        transactions,
        dates
    );

    return (
        <div className="analytics-page">

            {/* Historical Portfolio Chart */}
            <HistoricalPortfolioChart
                historicalEquity={historicalEquity}
                gainLossPercentage={calculatePortfolioReturn(stocks)}
            />

            {/* Risk and Diversification Stats */}
            <RiskDiversification
                stocks={stocks}
                historicalEquity={historicalEquity}
            />

            {/* Sector Allocation */}
            <SectorAllocation stocks={stocks} />

            {/* Trading Activity */}
            <TradingActivity transactions={transactions} />

        </div>
    );
}

export default Analytics;
