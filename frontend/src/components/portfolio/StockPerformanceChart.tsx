
import { useState } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import type { Stock, HistoricalStockPoint } from "../../types";

import "../portfolio/StockPerformanceChart.css";

/**
 * Available time periods for the stock chart.
 *
 * These are a TypeScript union type, meaning the range
 * variable can only contain one of these five values.
 */
type TimeRange = "1W" | "1M" | "3M" | "1Y" | "ALL";

/**
 * Information the parent Portfolio component must provide.
 */
interface StockPerformanceChartProps {
    stock: Stock;
    priceHistory: HistoricalStockPoint[];
}

/**
 * Displays historical stock prices for the selected holding.
 */
function StockPerformanceChart({
    stock,
    priceHistory
}: StockPerformanceChartProps) {

    // Tracks the currently selected chart time range.
    const [timeRange, setTimeRange] = useState<TimeRange>("1M");

    /**
     * Filter historical prices based on the selected range.
     *
     * Our current mock dataset only contains seven points,
     * so longer ranges currently display the available history.
     *
     * We'll use actual date-based filtering once we have
     * a larger historical dataset from the backend.
     */
    const getFilteredHistory = (): HistoricalStockPoint[] => {

        switch (timeRange) {
            case "1W":
                return priceHistory.slice(-4);

            case "1M":
                return priceHistory;

            case "3M":
            case "1Y":
            case "ALL":
                return priceHistory;

            default:
                return priceHistory;
        }
    };

    const chartData = getFilteredHistory();

    // Calculate the price change across the displayed period.
    const startingPrice = chartData[0]?.price ?? stock.currentPrice;
    const endingPrice = chartData[chartData.length - 1]?.price ?? stock.currentPrice;

    const priceChange = endingPrice - startingPrice;

    const priceChangePercentage =
        startingPrice !== 0
            ? (priceChange / startingPrice) * 100
            : 0;

    const isPositive = priceChange >= 0;

    // Format numbers as US dollar amounts.
    const formatCurrency = (value: number) =>
        `$${value.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    const ranges: TimeRange[] = ["1W", "1M", "3M", "1Y", "ALL"];

    return (
        <div className="stock-performance-card">

            {/* Chart heading and selected stock information */}
            <div className="stock-chart-header">

                <div>
                    <p className="chart-subtitle">
                        STOCK PERFORMANCE
                    </p>

                    <h3>{stock.ticker} Price History</h3>
                </div>

                <div className="stock-chart-price">
                    <h3>{formatCurrency(stock.currentPrice)}</h3>

                    <span className={isPositive ? "positive" : "negative"}>
                        {isPositive ? "+" : ""}
                        {formatCurrency(priceChange)}
                        {" "}({priceChangePercentage.toFixed(2)}%)
                    </span>
                </div>

            </div>

            {/* Time range selection */}
            <div className="chart-range-selector">

                {ranges.map((range) => (
                    <button
                        key={range}
                        className={
                            timeRange === range ? "active" : ""
                        }
                        onClick={() => setTimeRange(range)}
                    >
                        {range}
                    </button>
                ))}

            </div>

            {/* Historical price chart */}
            <div className="stock-chart-container">

                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData}
                            margin={{
                                top: 10,
                                right: 10,
                                left: 0,
                                bottom: 0
                            }}
                        >

                            <defs>
                                <linearGradient
                                    id="stockGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#75E6DA"
                                        stopOpacity={0.3}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#75E6DA"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="var(--border)"
                            />

                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--text-secondary)",
                                    fontSize: 11
                                }}
                            />

                            <YAxis
                                domain={["auto", "auto"]}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "var(--text-secondary)",
                                    fontSize: 11
                                }}
                                tickFormatter={(value) => `$${value}`}
                                width={55}
                            />

                            <Tooltip
                                formatter={(value) => [
                                    formatCurrency(Number(value)),
                                    "Price"
                                ]}
                                contentStyle={{
                                    background: "var(--surface)",
                                    border: "1px solid var(--border)",
                                    borderRadius: "8px",
                                    color: "var(--text-primary)"
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke="#75E6DA"
                                strokeWidth={2}
                                fill="url(#stockGradient)"
                                activeDot={{
                                    r: 5,
                                    fill: "#75E6DA",
                                    stroke: "#101820",
                                    strokeWidth: 2
                                }}
                            />

                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="chart-empty-state">
                        No historical price data available.
                    </div>
                )}

            </div>

        </div>
    );
}

export default StockPerformanceChart;
