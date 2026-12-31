
import type { Stock } from "../../types/index";
import { calculateHerfindahlIndex, calculateHistoricalPortfolioReturns, calculateLargestPositionPercentage, calculateMaximumDrawdown, calculatePortfolioVolatility, calculateTop5HoldingConcentration, numberOfSectors } from "../../utils/stockCalculations";

import "../analytics/RiskDiversification.css";

interface RiskDiversificationProps {
    stocks: Stock[];
    historicalEquity: Map<string, number>;
}


function RiskDiversification({
    stocks,
    historicalEquity
}: RiskDiversificationProps) {
    // Calculate all required statistic number
    // Gets the total number of unique sectors
    const numSectors = numberOfSectors(stocks);

    // Calculates a percentage of the portfolio made up by the largest holding
    const largestHolding = calculateLargestPositionPercentage(stocks);

    // Calculates a percentage of the portfolio made up by the 5 largests holdings
    const top5Holdings = calculateTop5HoldingConcentration(stocks);

    // Calculate maximum drawdown
    const maxDrawdown =  calculateMaximumDrawdown(historicalEquity);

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

    // Calculate portfolio volatility
    const historicalReturns = calculateHistoricalPortfolioReturns(historicalEquity);
    const volatility = calculatePortfolioVolatility(historicalReturns);
    // Display scale: 0–1%
    const volatilityPercentage = Math.min(
        Math.max((volatility / 1) * 100, 0),
        100
    );
    const volatilityIndex =
    volatility < 0.33 ? 0 :
    volatility <= 0.66 ? 1 : 2;

    // Use similar arrays to store various output values and index them
    const volatilityRatings = [
        {
            rating: "Low Volatility",
            description: "Your portfolio has experienced relatively small fluctuations in value.",
            className: "positive"
        },
        {
            rating: "Moderate Volatility",
            description: "Your portfolio has experienced moderate fluctuations in value.",
            className: "warning"
        },
        {
            rating: "High Volatility",
            description: "Your portfolio has experienced relatively large fluctuations in value.",
            className: "negative"
        }
    ];

    const currentVolatilityRating = volatilityRatings[volatilityIndex];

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

                {/* Maximum Drawdown */}
                <div>
                    <p>Maximum Historical Drawdown</p>
                    <strong className="negative">
                        -{maxDrawdown.toFixed(2)}%
                    </strong>
                    <p>Historical decline</p>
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

            {/* Volatility Rating */}
            <div className="portfolio-volatility">
                <h3 className={
                        (volatilityIndex===2) ? "negative" : 
                        (volatilityIndex===0) ? "positive" : "warning"
                    }>
                        {currentVolatilityRating.rating}
                </h3>

                <div className="volatility-scale">
                    <div className="volatility-labels">
                        <span>Lower Fluctuation</span>
                        <span>Higher Fluctuation</span>
                    </div>

                    <div className="volatility-bar">
                        <div
                            className="volatility-indicator"
                            style={{ width: `${volatilityPercentage}%` }}
                        />
                    </div>
                </div>
                <p>{currentVolatilityRating.description}</p>
            </div>
        </div>
    )
}

export default RiskDiversification;