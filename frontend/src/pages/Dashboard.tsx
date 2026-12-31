/**
 * Create the dashboard page
 */

import {useState} from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import {
    Wallet,
    DollarSign,
    TrendingUp,
    BriefcaseBusiness
} from "lucide-react";

import {
    portfolioSummary,
    performanceData,
    stocks,
    transactions
} from "../data/mockData";

import StatCard from "../components/general/StatCard";

import "../components/dashboard/Dashboard.css";

function Dashboard() {
    // create state var to auto-update component
    const [range, setRange] = useState("1W");

    const ranges = ["1W", "1M", "3M", "1Y", "ALL"];
    
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(value);

        return (
            <div className="dashboard">
    
                <div className="page-heading">
                    <div>
                        <h1>Welcome back</h1>
                        <p>Here's what's happening with your portfolio.</p>
                    </div>
                </div>
    
                {/* Portfolio statistics */}
    
                <div className="stats-grid">
    
                <StatCard
                    title="Portfolio Value"
                    value={portfolioSummary.portfolioValue}
                    format="currency"
                    icon={Wallet}
                />

                <StatCard
                    title="Total Invested"
                    value={portfolioSummary.totalInvested}
                    format="currency"
                    icon={DollarSign}
                />

                <StatCard
                    title="Unrealized Gain/Loss"
                    value={portfolioSummary.gainLoss}
                    format="currency"
                    icon={TrendingUp}
                    positive={portfolioSummary.gainLoss >= 0}
                />

                <StatCard
                    title="Positions"
                    value={portfolioSummary.positions}
                    format="number"
                    icon={BriefcaseBusiness}
                />
    
                </div>
    
                {/* Performance chart */}
    
                <section className="content-card">
                    <div className="section-header">
                        <div>
                            <h2>Portfolio Performance</h2>
                            <p>Track the value of your investments over time.</p>
                        </div>
    
                        <div className="range-selector">
                            {ranges.map((item) => (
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
    
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={performanceData}>
                                <defs>
                                    <linearGradient
                                        id="performanceGradient"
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
                                    tickFormatter={(value) =>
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
                                    formatter={(value) => [
                                        formatCurrency(Number(value)),
                                        "Portfolio Value"
                                    ]}
                                />
    
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#75E6DA"
                                    strokeWidth={2}
                                    fill="url(#performanceGradient)"
                                    activeDot={{ r: 5 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
    
                {/* Holdings and transactions */}
    
                <div className="dashboard-bottom">
    
                    <section className="content-card holdings-card">
                        <div className="section-header">
                            <div>
                                <h2>Top Holdings</h2>
                                <p>Your largest investments.</p>
                            </div>
                        </div>
    
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Stock</th>
                                        <th>Shares</th>
                                        <th>Market Value</th>
                                        <th>Return</th>
                                    </tr>
                                </thead>
    
                                <tbody>
                                    {stocks.slice(0, 4).map((stock) => {
                                        const marketValue =
                                            stock.shares * stock.currentPrice;
    
                                        const costBasis =
                                            stock.shares * stock.averageCost;
    
                                        const gainLoss =
                                            ((marketValue - costBasis) / costBasis) * 100;
    
                                        return (
                                            <tr key={stock.ticker}>
                                                <td>
                                                    <strong>{stock.ticker}</strong>
                                                    <span className="company-name">
                                                        {stock.companyName}
                                                    </span>
                                                </td>
    
                                                <td>{stock.shares}</td>
    
                                                <td>{formatCurrency(marketValue)}</td>
    
                                                <td className="positive">
                                                    +{gainLoss.toFixed(2)}%
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </section>
    
                    <section className="content-card transactions-card">
                        <div className="section-header">
                            <div>
                                <h2>Recent Activity</h2>
                                <p>Your latest transactions.</p>
                            </div>
                        </div>
    
                        {transactions.map((transaction) => (
                            <div className="transaction-row" key={transaction.id}>
                                <div>
                                    <strong>{transaction.ticker}</strong>
                                    <span className="company-name">
                                        {transaction.date}
                                    </span>
                                </div>
    
                                <div className="transaction-details">
                                    <span className={
                                        transaction.type === "BUY"
                                            ? "positive"
                                            : "negative"
                                    }>
                                        {transaction.type}
                                    </span>
    
                                    <strong>
                                        {formatCurrency(
                                            transaction.shares * transaction.price
                                        )}
                                    </strong>
                                </div>
                            </div>
                        ))}
                    </section>
    
                </div>
    
            </div>
        );
}

export default Dashboard;