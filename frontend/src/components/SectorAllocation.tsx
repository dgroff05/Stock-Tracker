
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import type { Stock } from "../types";
import { calculateMarketValue } from "../utils/stockCalculations";

/**
 * Information required by the allocation chart.
 */
interface SectorAllocationProps {
    stocks: Stock[];
}

// Create new Sector type to help store data
interface Sector {
    type: string;
    marketValue: number;
}

// Finds all possible sectors from the users portfolio and adds up their market value
function getAllocationData(stocks: Stock[]): Sector[] {
    const sectorMap = new Map<string, number>();

    stocks.forEach(stock => {
        const sector = stock.sector;
        const marketValue = calculateMarketValue(stock);

        // Check whether this sector already exists.
        if (sectorMap.has(sector)) {
            sectorMap.set(
                sector,
                sectorMap.get(sector)! + marketValue
            );
        } else {
            // Add a new sector.
            sectorMap.set(sector, marketValue);
        }
    });

    // Convert the Map into the array format Recharts expects.
    return Array.from(sectorMap, ([type, marketValue]) => ({
        type,
        marketValue
    }));
}

// Makes sector keys more user friendly instead of all lowercase
function formatSectorName(sector: string): string {
    return sector
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

/**
 * Colors used for the different sectors in the donut chart.
 *
 * Additional sectors cycle through these colors.
 */
const ALLOCATION_COLORS = [
    "#E88973",
    "#D9AA58",
    "#86A98B",
    "#C68BA5",
    "#718EAD",
    "#C77C48",
    "#69AFA3",
    "#9B91B8",
    "#C5B96F",
    "#B96F70",
    "#89949D"
];

/**
 * Displays how the user's portfolio is distributed
 * across their stock sectors.
 */
function SectorAllocation({
    stocks
}: SectorAllocationProps) {

    // Gets the data needed for the pie chart
    const sectors = getAllocationData(stocks);

    // Calculate the total market value of all sectors.
    const totalValue = sectors.reduce(
        (total, sector) => total + sector.marketValue,
        0
    );

    // Calculate the percentage represented by each sector.
    const chartData = sectors.map((sector) => ({
        ...sector,
        percentage:
            totalValue > 0
                ? (sector.marketValue / totalValue) * 100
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
                        SECTOR ALLOCATION BREAKDOWN
                    </p>

                    <h3>Portfolio Sector Allocation</h3>
                </div>

                <span className="allocation-position-count">
                    {stocks.length} Positions Across {sectors.length} Sectors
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
                                    nameKey="type"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="62%"
                                    outerRadius="85%"
                                    paddingAngle={2}
                                    stroke="none"
                                >
                                    {chartData.map((sector, index) => (
                                        <Cell
                                            key={sector.type}
                                            fill={
                                                ALLOCATION_COLORS[
                                                    index % ALLOCATION_COLORS.length
                                                ]
                                            }
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value, name) => [
                                        formatCurrency(Number(value)),
                                        formatSectorName(String(name))
                                    ]}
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

                    {/* Sector allocation legend */}
                    <div className="allocation-legend">

                        {chartData.map((sector, index) => (
                            <div
                                key={sector.type}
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

                                    <span>{formatSectorName(sector.type)}</span>

                                </div>

                                <div className="allocation-legend-value">

                                    <span>
                                        {sector.percentage.toFixed(1)}%
                                    </span>

                                    <span>
                                        {formatCurrency(sector.marketValue)}
                                    </span>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            ) : (
                <div className="allocation-empty-state">
                    No portfolio sectors to display.
                </div>
            )}

        </div>
    );
}

export default SectorAllocation;
