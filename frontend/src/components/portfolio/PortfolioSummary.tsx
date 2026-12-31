
import type { Stock } from "../../types";

import StatCard from "../general/StatCard";

import {
    calculateMarketValue,
    calculatePercentageReturn,
    calculateAveragePositionReturn,
    getLargestPosition,
    getBestPerformer,
    getWorstPerformer
} from "../../utils/stockCalculations";

import { 
    Briefcase,  
    ChartNoAxesCombined,  
    PieChart, 
    TrendingDown, 
    Trophy 
} from "lucide-react";

// TODO: Import the icons you need from lucide-react.

interface PortfolioSummaryProps {
    stocks: Stock[];
}

function PortfolioSummary({ stocks }: PortfolioSummaryProps) {

    // Calculate the number of holdings.
    const holdings: number = stocks.length

    // Find the largest position. This function can return undefined.
    const largestPosition: Stock = getLargestPosition(stocks);

    // Find the best performer. This function can return undefined.
    const bestPerformer: Stock = getBestPerformer(stocks);

    // TODO 4: Find the worst performer. This function can return undefined.
    const worstPerformer: Stock = getWorstPerformer(stocks);

    // TODO 5: Calculate the average position return.
    const averagePositionReturn: number = calculateAveragePositionReturn(stocks);

    return (
        <div className="portfolio-summary">

            {/* Number of Holdings */}
            <StatCard
                title="Number of Holdings"
                value={holdings}
                format="number"
                icon={Briefcase}
            />

            {/* Largest Position */}
            <StatCard
                title="Largest Position"
                value={calculateMarketValue(largestPosition) ?? 0}
                format="currency"
                icon={PieChart}
                subtitle={
                    largestPosition
                        ? `${largestPosition.ticker} · ${largestPosition.companyName}`
                        : "No positions available"
                }
            />

            {/* Best Performer */}
            <StatCard
                title="Best Performer"
                value={calculatePercentageReturn(bestPerformer) ?? 0}
                format="percentage"
                icon={Trophy}
                positive={true}
                subtitle={
                    bestPerformer
                        ? `${bestPerformer.ticker} · ${bestPerformer.companyName}`
                        : "No positions available"
                }
            />

            {/* Worst Performer */}
            <StatCard
                title="Worst Performer"
                value={calculatePercentageReturn(worstPerformer) ?? 0}
                format="percentage"
                icon={TrendingDown}
                positive={false}
                subtitle={
                    worstPerformer
                        ? `${worstPerformer.ticker} · ${worstPerformer.companyName}`
                        : "No positions available"
                }
            />

            {/* Average Position Return */}
            <StatCard
                title="Average Position Return"
                value={averagePositionReturn}
                format="percentage"
                icon={ChartNoAxesCombined}
                positive={averagePositionReturn > 0}
                subtitle="Across all holdings"
            />

        </div>
    );
}

export default PortfolioSummary;
