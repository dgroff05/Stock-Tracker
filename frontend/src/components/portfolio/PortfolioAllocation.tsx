
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import type { Stock } from "../../types";
import { calculateMarketValue } from "../../utils/stockCalculations";

import "../portfolio/PortfolioAllocation.css";

/**
 * Information required by the allocation chart.
 */
interface PortfolioAllocationProps {
    stocks: Stock[];
}

/**
 * Colors used for the different holdings in the donut chart.
 *
 * Additional holdings cycle through these colors.
 */
const ALLOCATION_COLORS = [
    "#75E6DA",
    "#5586A6",
    "#A78BFA",
    "#E5A85B",
    "#F06B73",
    "#6EBF8B",
    "#D18BC5",
    "#8BA5D9",
    "#C5B36A",
    "#70B9B0",
    "#A3A3A3",
    "#D68A65"
];

/**
 * Displays how the user's portfolio is distributed
 * across their individual stock holdings.
 */
function PortfolioAllocation({
    stocks
}: PortfolioAllocationProps) {

    /**
     * Convert the Stock objects into chart data.
     *
     * Each holding gets a market value and allocation percentage.
     */
    const allocationData = stocks.map((stock) => {

        const marketValue = calculateMarketValue(stock);

        return {
            ticker: stock.ticker,
            marketValue,
            shares: stock.shares
        };
    });

    // Calculate the total market value of all holdings.
    const totalValue = allocationData.reduce(
        (total, stock) => total + stock.marketValue,
        0
    );

    // Calculate the percentage represented by each holding.
    const chartData = allocationData.map((stock) => ({
        ...stock,
        percentage:
            totalValue > 0
                ? (stock.marketValue / totalValue) * 100
                : 0
    }));

    const formatCurrency = (value: number) =>
        `$${value.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="portfolio-allocation-card">

            <div className="allocation-header">
                <div>
                    <p className="chart-subtitle">
                        PORTFOLIO BREAKDOWN
                    </p>

                    <h3>Portfolio Allocation</h3>
                </div>

                <span className="allocation-position-count">
                    {stocks.length} Positions
                </span>
            </div>

            {stocks.length > 0 && totalValue > 0 ? (

                <div className="allocation-content">

                    {/* Donut chart */}
                    <div className="allocation-chart">

                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>

                                <Pie
                                    data={chartData}
                                    dataKey="marketValue"
                                    nameKey="ticker"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="62%"
                                    outerRadius="85%"
                                    paddingAngle={2}
                                    stroke="none"
                                >
                                    {chartData.map((stock, index) => (
                                        <Cell
                                            key={stock.ticker}
                                            fill={
                                                ALLOCATION_COLORS[
                                                    index % ALLOCATION_COLORS.length
                                                ]
                                            }
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) =>
                                        formatCurrency(Number(value))
                                    }
                                    contentStyle={{
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: "8px",
                                        color: "var(--text-primary)"
                                    }}
                                />

                            </PieChart>
                        </ResponsiveContainer>

                        {/* Total value in the center of the donut */}
                        <div className="allocation-center">
                            <span>Total Value</span>
                            <strong>{formatCurrency(totalValue)}</strong>
                        </div>

                    </div>

                    {/* Holding allocation legend */}
                    <div className="allocation-legend">

                        {chartData.map((stock, index) => (
                            <div
                                key={stock.ticker}
                                className="allocation-legend-item"
                            >

                                <div className="allocation-legend-name">

                                    <span
                                        className="allocation-color"
                                        style={{
                                            backgroundColor:
                                                ALLOCATION_COLORS[
                                                    index % ALLOCATION_COLORS.length
                                                ]
                                        }}
                                    />

                                    <span>{stock.ticker}</span>

                                </div>

                                <div className="allocation-legend-value">

                                    <span>
                                        {stock.percentage.toFixed(1)}%
                                    </span>

                                    <span>
                                        {formatCurrency(stock.marketValue)}
                                    </span>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            ) : (
                <div className="allocation-empty-state">
                    No portfolio holdings to display.
                </div>
            )}

        </div>
    );
}

export default PortfolioAllocation;
