
import { useMemo, useState } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";



import "../analytics/HistoricalPortfolioChart.css";
import { calculateHistoricalDrawdowns } from "../../utils/stockCalculations";

interface HistoricalPortfolioChartProps {
    historicalEquity: Map<string, number>;
    gainLossPercentage: number;
}

function HistoricalPortfolioChart({
    historicalEquity,
    gainLossPercentage
}: HistoricalPortfolioChartProps) {

    const [range, setRange] = useState("ALL");

    const ranges = ["1W", "1M", "ALL"];

    // Format monetary values
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(value);

    // Calculate historical drawdowns
    const historicalDrawdowns = useMemo(
        () => calculateHistoricalDrawdowns(historicalEquity),
        [historicalEquity]
    );

    // Prepare chart data
    const chartData = useMemo(() => {
        return Array.from(historicalEquity.entries()).map(
            ([date, value]) => ({
                date,
                value,
                drawdown: historicalDrawdowns.get(date) ?? 0
            })
        );
    }, [historicalEquity, historicalDrawdowns]);

    // Filter data based on selected range
    const filteredData = useMemo(() => {

        if (range === "ALL" || chartData.length === 0) {
            return chartData;
        }

        const latestDate = new Date(
            `${chartData[chartData.length - 1].date}T00:00:00`
        );

        const days = range === "1W" ? 7 : 30;

        const cutoffDate = new Date(latestDate);
        cutoffDate.setDate(cutoffDate.getDate() - days);

        return chartData.filter(point => {
            const pointDate = new Date(`${point.date}T00:00:00`);
            return pointDate >= cutoffDate;
        });

    }, [chartData, range]);

    // Find maximum drawdown in the displayed period
    const maximumDrawdown = filteredData.length > 0
        ? Math.min(...filteredData.map(point => point.drawdown))
        : 0;

    // Current equity
    const currentEquity = filteredData.length > 0
        ? filteredData[filteredData.length - 1].value
        : 0;

    return (
        <section className="content-card historical-chart">

            <div className="section-header">
                <div>
                    <h2>Historical Portfolio Analysis</h2>
                    <p>Track portfolio value and historical drawdowns.</p>
                </div>

                <div className="range-selector">
                    {ranges.map(item => (
                        <button
                            key={item}
                            className={range === item ? "selected" : ""}
                            onClick={() => setRange(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary statistics */}
            <div className="historical-stats">

                <div>
                    <span>Current Portfolio Equity</span>
                    <strong>{formatCurrency(currentEquity)}</strong>
                </div>

                <div>
                    <span>Current Gain/Loss</span>
                    <strong className={gainLossPercentage >= 0 ? "positive" : "negative"}>
                    {gainLossPercentage > 0 ? "+" : ""}
                    {gainLossPercentage.toFixed(2)}%
                    </strong>
                </div>

                <div>
                    <span>Maximum Drawdown</span>
                    <strong className="negative">
                        {maximumDrawdown.toFixed(2)}%
                    </strong>
                </div>

            </div>

            {/* Portfolio Equity Chart */}
            <div className="historical-chart-section">

                <h3>Portfolio Equity</h3>

                <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={filteredData}>

                            <defs>
                                <linearGradient
                                    id="historicalEquityGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#75E6DA"
                                        stopOpacity={0.25}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#75E6DA"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                stroke="#263743"
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="date"
                                stroke="#AAB7C4"
                                tickLine={false}
                                axisLine={false}
                            />

                            <YAxis
                                stroke="#AAB7C4"
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={value =>
                                    `$${(value / 1000).toFixed(0)}k`
                                }
                            />

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#192630",
                                    border: "1px solid #344A58",
                                    borderRadius: "8px",
                                    color: "#FFFFFF"
                                }}
                                formatter={value => [
                                    formatCurrency(Number(value)),
                                    "Portfolio Equity"
                                ]}
                            />

                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#75E6DA"
                                strokeWidth={2}
                                fill="url(#historicalEquityGradient)"
                                activeDot={{ r: 5 }}
                            />

                        </AreaChart>
                    </ResponsiveContainer>
                </div>

            </div>

            {/* Drawdown Chart */}
            <div className="historical-chart-section">

                <h3>Portfolio Drawdown</h3>

                <div className="chart-container">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={filteredData}>

                            <defs>
                                <linearGradient
                                    id="drawdownGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#EF6461"
                                        stopOpacity={0.35}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#EF6461"
                                        stopOpacity={0.05}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                stroke="#263743"
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="date"
                                stroke="#AAB7C4"
                                tickLine={false}
                                axisLine={false}
                            />

                            <YAxis
                                stroke="#AAB7C4"
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={value =>
                                    `${value.toFixed(1)}%`
                                }
                            />

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#192630",
                                    border: "1px solid #344A58",
                                    borderRadius: "8px",
                                    color: "#FFFFFF"
                                }}
                                formatter={value => [
                                    `${Number(value).toFixed(2)}%`,
                                    "Drawdown"
                                ]}
                            />

                            <Area
                                type="monotone"
                                dataKey="drawdown"
                                stroke="#EF6461"
                                strokeWidth={2}
                                fill="url(#drawdownGradient)"
                                activeDot={{ r: 5 }}
                            />

                        </AreaChart>
                    </ResponsiveContainer>
                </div>

            </div>

        </section>
    );
}

export default HistoricalPortfolioChart;
