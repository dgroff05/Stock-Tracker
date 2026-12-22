
import type { Stock } from "../types/index";
import { calculateHerfindahlIndex, calculateLargestPositionPercentage, calculateTop5HoldingConcentration, numberOfSectors } from "../utils/stockCalculations";


interface RiskDiversificationProps {
    stocks: Stock[];
}


function RiskDiversification({
    stocks
}: RiskDiversificationProps) {
    // Calculate all required statistic number
    // Gets the total number of unique sectors
    const numSectors = numberOfSectors(stocks);

    // Calculates a percentage of the portfolio made up by the largest holding
    const largestHolding = calculateLargestPositionPercentage(stocks);

    // Calculates a percentage of the portfolio made up by the 5 largests holdings
    const top5Holdings = calculateTop5HoldingConcentration(stocks);

    // Calculates the Herfindahl-Hirschman Index (HHI). Higher number means more concentrated
    // Then calculates a diversification based on the HHI
    const herfindahlIndex = calculateHerfindahlIndex(stocks);
    const concentrationPercentage = Math.min(
        // divide by .50 to shorten the bar since the main data exists in 0-25%
        Math.max(herfindahlIndex / .50 * 100, 0),
        100
    );
    // Calculates an index value so we can index for the same corresponding array values
    const diversificationIndex = (herfindahlIndex > 0.25) ? 0 : (herfindahlIndex > 0.15) ? 1 : 2;
    const diversificationRatings = [
        {
            rating: "Highly Concentrated",
            description: "Your investments are focused in a few holdings with relatively high concentration.",
            className: "negative"
        },
        {
            rating: "Moderately Concentrated",
            description: "Your investments are spread across a handful of holdings with relatively moderate concentration.",
            className: "warning"
        },
        {
            rating: "Well Diversified",
            description: "Your investments are spread across multiple holdings with relatively low concentration.",
            className: "positive"
        }
    ];
    
    const currentRating = diversificationRatings[diversificationIndex];

    return (
        <div className="risk-diversification-card">
            {/* Heading */}
            <div className="risk-diversification-heading">
                <h3>Risk and Diversification</h3>
            </div>

            {/* Stats */}
            <div className="risk-diversification-stats">
                {/* Number of Sectors */}
                <div>
                    <p>Number of Sectors</p>
                    <strong>{numSectors}</strong>
                    <p>Sector Exposure</p>
                </div>

                {/* Largest Holding */}
                <div>
                    <p>Largest Holding</p>
                    <strong>{largestHolding.toFixed(2)}%</strong>
                    <p>Of portfolio value</p>
                </div>

                {/* Top 5 Holdings */}
                <div>
                    <p>Top 5 holdings</p>
                    <strong>{top5Holdings.toFixed(2)}%</strong>
                    <p>Combined concentration</p>
                </div>
            </div>

            {/* Diversification Rating using herfindahl index */}
            <div className="diversification-rating">
                <h3 className={
                    (diversificationIndex===2) ? "positive" : 
                    (diversificationIndex===0) ? "negative" : "warning"
                }>
                    {currentRating.rating}
                </h3>
                <div className="concentration-scale">
                    <div className="concentration-labels">
                        <span>More Diversified</span>
                        <span>More Concentrated</span>
                    </div>

                    <div className="concentration-bar">
                        <div
                            className="concentration-indicator"
                            style={{ width: `${concentrationPercentage}%` }}
                        />

                        <div className="concentration-marker marker-15" />
                        <div className="concentration-marker marker-25" />
                    </div>
                </div>
                <p>{currentRating.description}</p>
            </div>
        </div>
    )
}

export default RiskDiversification;