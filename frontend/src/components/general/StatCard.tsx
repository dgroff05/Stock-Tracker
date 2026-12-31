/**
 * Create the stat cards used for display
 */

import type { LucideIcon } from "lucide-react";

import "../general/StatCard.css";

interface StatCardProps {
    title: string;
    value: number;
    format?: "currency" | "number" | "percentage";
    change?: string;
    icon: LucideIcon;
    positive?: boolean;
    subtitle?: string;
}

function StatCard({
    title,
    value,
    format = "currency",
    change,
    icon: Icon,
    positive,
    subtitle
}: StatCardProps) {

    const formattedValue = {
        currency: value.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        }),
        number: value.toLocaleString("en-US"),
        percentage: `${value.toFixed(2)}%`
    }[format];

    return (
        <div className="stat-card">
            <div className="stat-card-header">
                <span>{title}</span>
                <Icon size={20} />
            </div>

            <div className={`stat-card-value ${
                positive === undefined
                    ? ""
                    : positive
                        ? "positive"
                        : "negative"
            }`}>
                {formattedValue}
            </div>

            {subtitle && (
                <div className="stat-card-subtitle">
                    {subtitle}
                </div>
            )}

            {change && (
                <div className={positive ? "positive" : "negative"}>
                    {change}
                </div>
            )}
        </div>
    );
}

export default StatCard;