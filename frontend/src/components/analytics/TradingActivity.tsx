
import type { Transaction } from "../../types";
import { calculateMonthlyTradingActivity, calculateTradingActivitySummary, getBiggestBuy, getBiggestSell } from "../../utils/stockCalculations";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

import "../analytics/TradingActivity.css";

interface TradingActivityProps {
    transactions: Transaction[];
}


function TradingActivity({
    transactions
}: TradingActivityProps) {
    // Calculates total transactions, number of buy and sell transactions, total buy value, and total sell value
    const transactionSummary = calculateTradingActivitySummary(transactions);

    // Calculates monthly buy and sell activity
    const monthlyActivity = calculateMonthlyTradingActivity(transactions);

    // Get the biggest buy transaction
    const biggestBuy = getBiggestBuy(transactions);

    // Get the biggest sell transaction
    const biggestSell = getBiggestSell(transactions);


    return (
        <div className="trading-activity-card">
            {/* Heading */}
            <div className="transaction-activity-heading">
                <h3>Trading Activity</h3>
            </div>

            {/* Transaction Stats */}
            <div className="transaction-activity-stats">
                
                <div>
                    <p>Total Transactions</p>
                    <strong>{transactionSummary.totalTransactions}</strong>
                    <p>Transactions recorded</p>
                </div>

                <div>
                    <p>Buy Transactions</p>
                    <strong className="positive">
                        {transactionSummary.buyTransactions}
                    </strong>
                    <p>Purchases made</p>
                </div>

                <div>
                    <p>Sell Transactions</p>
                    <strong className="negative">
                        {transactionSummary.sellTransactions}
                    </strong>
                    <p>Sales made</p>
                </div>

                <div>
                    <p>Total Trading Volume</p>
                    <strong>${(transactionSummary.totalSellValue + transactionSummary.totalBuyValue).toFixed(2)}</strong>
                    <p>Purchases + sales</p>
                </div>
            </div>

            {/* Monthly Trading Activity Chart */}
            <div className="monthly-trading-chart">
                <strong>Monthly Trading Activity</strong>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart 
                        data={monthlyActivity}
                        margin={{
                            top: 10,
                            right: 10,
                            left: 10,
                            bottom: 5
                        }}
                    >
                        <CartesianGrid 
                            stroke="#293640"
                            strokeDasharray="3 3" 
                            vertical={false}
                        />

                        <XAxis 
                            dataKey="month" 
                            stroke="#9ba8b2"
                            tickLine={false}
                            axisLine={false}
                        />

                        <YAxis 
                            stroke="#9ba8b2"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => 
                                `$${value.toLocaleString()}`
                            }
                        />

                        <Tooltip 
                            formatter={(value) =>
                                `$${Number(value).toLocaleString("en-US", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}`
                            }
                            contentStyle={{
                                backgroundColor: "#1c2933",
                                border: "1px solid #354550",
                                borderRadius: "8px",
                                color: "#ffffff"
                            }}
                        />

                        <Legend />

                        <Bar
                            dataKey="buyValue"
                            name="Buys"
                            fill="#75e6da"
                            radius={[4, 4, 0, 0]}
                        />

                        <Bar 
                            dataKey="sellValue"
                            name="Sells"
                            fill="#4779a8"
                            radius={[4, 4, 0, 0]}
                        />

                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Biggest BUY and SELL Transactions */}
            <div className="largest-buy-sell">
                <BiggestTransactionCard
                transaction={biggestBuy}
                type="BUY"
                />

                <BiggestTransactionCard
                    transaction={biggestSell}
                    type="SELL"
                />
            </div>

        </div>
    );
}

export default TradingActivity;




/* Transaction Cards Helper */
interface BiggestTransactionCardProps {
    transaction: Transaction | null;
    type: "BUY" | "SELL";
}

function BiggestTransactionCard({
    transaction,
    type
}: BiggestTransactionCardProps) {
    if (!transaction) {
        return (
            <div className="biggest-transaction-card">
                <h4>Biggest {type === "BUY" ? "Buy" : "Sell"}</h4>
                <p>No transactions available.</p>
            </div>
        );
    }

    const totalValue = transaction.shares * transaction.price;

    return (
        <div className="biggest-transaction-card">
            <h4>Biggest {type === "BUY" ? "Buy" : "Sell"}</h4>

            <strong className={type === "BUY" ? "positive" : "negative"}>
                ${totalValue.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}
            </strong>

            <h3>{transaction.ticker}</h3>

            <p>
                {transaction.shares} shares × ${transaction.price.toFixed(2)}
            </p>

            <p>
                {new Date(`${transaction.date}T12:00:00`).toLocaleDateString(
                    "en-US",
                    {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    }
                )}
            </p>
        </div>
    );
}