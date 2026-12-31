import { useState } from "react";
import type { Transaction, Stock } from "../../types";
import { ArrowUpDown, Download, Search } from "lucide-react";
import Modal from "../general/Modal";

import "../transactions/TransactionsTable.css";

type SortColumn =
    | "ticker"
    | "type"
    | "shares"
    | "price"
    | "date"
    | "transactionValue";

type SortDirection = "asc" | "desc";

interface TransactionsTableProps {
    transactions: Transaction[];
    stocks: Stock[];
}


function TransactionsTable({
    transactions,
    stocks
}: TransactionsTableProps) {

    // set default page size
    const [pageSize, setPageSize] = useState(25);

    // Tracks the current page. Pages start at 1.
    const [currentPage, setCurrentPage] = useState(1);

    // Controls what the table sorts by and which direction
    const [sortColumn, setSortColumn] = useState<SortColumn>("date");
    const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

    // create state for the search field
    const [searchQuery, setSearchQuery] = useState("");

    // create state for transaction type filtering
    const [typeFilter, setTypeFilter] = useState<"ALL" | "BUY" | "SELL">("ALL");

    // create state for date range filtering
    const [dateRangeFilter, setDateRangeFilter] = useState<
        "All Time" | "Last 30 Days" | "Last 90 Days" | "This Year"
    >("All Time");

    // create states for export dialog and whether to use only filtered transactions in exporting
    const [isExportOpen, setIsExportOpen] = useState(false);
    const [exportFilteredOnly, setExportFilteredOnly] = useState(true);

    // create state to track which stock ticker is selected
    const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

    // handles changing the sort
    function handleSort(column: SortColumn) {

        if (sortColumn === column) {
            // Reverse the direction if clicking the same column.
            setSortDirection(
                sortDirection === "asc" ? "desc" : "asc"
            );
        } else {
            // Change the column being sorted.
            setSortColumn(column);
    
            // Text starts A-Z; numerical values start highest-first.
            setSortDirection(column === "ticker" ? "asc" : "desc");
        }
    
        setCurrentPage(1);
    }

    /**
     * Escapes a value so it can safely be used in a CSV file.
     * @param value the value to escape
     * @returns the escaped CSV value
     */
    function escapeCSV(value: string | number): string {
        const stringValue = String(value);

        // Wrap values containing commas, quotes, or newlines in quotes.
        if (/[",\n\r]/.test(stringValue)) {
            return `"${stringValue.replace(/"/g, '""')}"`;
        }

        return stringValue;
    }

    // Handles exporting transactions to a CSV
    function handleExport() {
        // Decide whether we are using filterd transactions or all transactions
        const dataToExport = exportFilteredOnly
            ? displayedTransactions
            : transactions;
    
        // CSV column headers
        const headers = ["Date", "Ticker", "Type", "Shares", "Price", "Transaction Value"];
    
        // translate each transaction into essentially a record
        const rows = dataToExport.map(transaction => [
            formatDate(transaction.date),
            transaction.ticker,
            transaction.type,
            transaction.shares,
            transaction.price,
            transaction.shares * transaction.price
        ]);
    
        // build the CSV string
        const csvContent = [
            // add the headers to the start of the string
            headers.map(escapeCSV).join(","),
            // adds the records to the content array
            ...rows.map(row => row.map(escapeCSV).join(","))
        // place new line after every row
        ].join("\n");
    
        // create Binary Large Object to convert our CSV string into file like data
        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });
    
        // create temporary URL for the browser to download from
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
    
        // Downloads the CSV file
        link.href = url;
        link.download = "stock-transactions.csv";
        link.click();
    
        // Clean up, releases temp URL
        URL.revokeObjectURL(url);
    
        // Closes pop-up dialog
        setIsExportOpen(false);
    }

    /**
     * Takes a YYYY-MM-DD date string and converts it into "Month Day, Year."
     * @param date the date string. Must be in YYYY-MM-DD format.
     * @returns the new, user friendly date string
     */
    function formatDate(date: string) {
        const months = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec"
        ]

        // Disect date YYYY-MM-DD for month, day, and year
        const year: string = date.slice(0, 4);
        const index: number = (date.slice(5, 6) === "0") ? Number(date.slice(6, 7)) : Number(date.slice(5, 7));
        const month: string = months[index - 1];
        const day: string = (date.slice(8, 9) === "0") ? date.slice(9): date.slice(8);

        return `${month} ${day}, ${year}`;
    }

    // Query for transaction based on ticker or type or date
    const filteredTransactions = transactions.filter((transaction) => {
        const query = searchQuery.toLowerCase().trim();
        const formattedDate = formatDate(transaction.date);
    
        return (
            transaction.ticker.toLowerCase().includes(query) ||
            transaction.type.toLowerCase().includes(query) ||
            formattedDate.toLowerCase().includes(query)
        );
    });


    /**
     * Sort transactions based on the given column.
     *
     * We create a copy first because JavaScript's sort()
     * modifies the original array.
     * 
     * Sorts on filtered transactions to allow sorting after a search
     */
    const sortedTransactions = [...filteredTransactions].sort((a, b) => {

        let comparison = 0;
    
        switch (sortColumn) {
            case "ticker":
                comparison = a.ticker.localeCompare(b.ticker);
                break;
            
            case "type":
                comparison = a.type.localeCompare(b.type);
                break;
    
            case "shares":
                comparison = a.shares - b.shares;
                break;
    
            case "price":
                comparison = a.price - b.price;
                break;

            case "date":
                comparison = a.date.localeCompare(b.date);
                break;
    
            case "transactionValue":
                comparison = (a.price * a.shares) - (b.price * b.shares);
                break;
        }
    
        return sortDirection === "asc" ? comparison : -comparison;
    });


    /**
     * Function to set the type filter used
     * @param type the transaction type as a string
     */
    function typeFiltering(type: "ALL" | "BUY" | "SELL") {
        setTypeFilter(type);
        setCurrentPage(1);
    }

    /**
     * Function to set the date range filter used
     * @param range the date range to use
     */
    function dateFiltering(range: "All Time" | "Last 30 Days" | "Last 90 Days" | "This Year") {
        setDateRangeFilter(range);
        setCurrentPage(1);
    }

    // Only display the transactions belonging to the current page and selected filters.
    const displayedTransactions = sortedTransactions.filter((transaction) => {
        // Filter by transaction type
        const matchesType =
            typeFilter === "ALL" || transaction.type === typeFilter;
    
        // Filter by date range
        const transactionDate = new Date(`${transaction.date}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
    
        let matchesDate = true;
    
        switch (dateRangeFilter) {
            case "Last 30 Days": {
                const cutoff = new Date(today);
                cutoff.setDate(today.getDate() - 30);
                matchesDate = transactionDate >= cutoff && transactionDate <= today;
                break;
            }
    
            case "Last 90 Days": {
                const cutoff = new Date(today);
                cutoff.setDate(today.getDate() - 90);
                matchesDate = transactionDate >= cutoff && transactionDate <= today;
                break;
            }
    
            case "This Year":
                matchesDate = transactionDate.getFullYear() === today.getFullYear();
                break;
    
            case "All Time":
                matchesDate = true;
                break;
        }
    
        return matchesType && matchesDate;
    });

    // Calculate how many pages are needed, ensures 1/0 never appears
    const totalPages = Math.max(1, Math.ceil(displayedTransactions.length / pageSize));

    // Determine which transactions belong on the current page.
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return (
        <div className="transactions-table-card">
            
            {/* Table Header */}
            <div className="transactions-table-header">
                <div className="transactions-header-info">
                    <h3>Transaction History</h3>
                    <p>
                        A list of your transactions ordered from newest to oldest. 
                        Sort by column value with ascending or descending order or 
                        search for a specific ticker, transaction type, or date.
                    </p>
                </div>

                <div className="transactions-header-actions">
                    { /* Search Bar */}
                    <div className="transactions-search">
                        <Search size={16} />

                        <input
                            type="text"
                            placeholder="Search by ticker, type, or date"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>

                    {/* Export to CSV button */}
                    <button
                        className="transactions-export-button"
                        onClick={() => setIsExportOpen(true)} 
                    >
                        <Download size={16} />
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>
            
            {/* Filtering toolbar */}
            <div className="transactions-filter-toolbar">
                <div className="transactions-filter-row">
                    {/* Component Heading */}
                    <div>
                        <span className="transactions-count">
                            {displayedTransactions.length} Transactions
                        </span>
                    </div>

                    {/* Transaction type filtering */}
                    <div className="transaction-type-filters">
                        <button
                            className={`transaction-filter-button ${typeFilter === "ALL" ? "active" : ""}`}
                            onClick={() => typeFiltering("ALL")}
                            aria-pressed={typeFilter === "ALL"}
                        >
                            ALL
                        </button>

                        <button
                            className={`transaction-filter-button buy ${typeFilter === "BUY" ? "active" : ""}`}
                            onClick={() => typeFiltering("BUY")}
                            aria-pressed={typeFilter === "BUY"}
                        >
                            BUY
                        </button>

                        <button
                            className={`transaction-filter-button sell ${typeFilter === "SELL" ? "active" : ""}`}
                            onClick={() => typeFiltering("SELL")}
                            aria-pressed={typeFilter === "SELL"}
                        >
                            SELL
                        </button>
                    </div>
                </div>

                <div className="transactions-filter-row">
                    {/* Date range filtering */}
                    <div className="transaction-date-filtering">
                        <button
                            className={`transaction-date-button ${dateRangeFilter === "All Time" ? "active" : ""}`}
                            onClick={() => dateFiltering("All Time")}
                            aria-pressed={dateRangeFilter === "All Time"}
                        >
                            All Time
                        </button>

                        <button
                            className={`transaction-date-button ${dateRangeFilter === "Last 30 Days" ? "active" : ""}`}
                            onClick={() => dateFiltering("Last 30 Days")}
                            aria-pressed={dateRangeFilter === "Last 30 Days"}
                        >
                            Last 30 Days
                        </button>

                        <button
                            className={`transaction-date-button ${dateRangeFilter === "Last 90 Days" ? "active" : ""}`}
                            onClick={() => dateFiltering("Last 90 Days")}
                            aria-pressed={dateRangeFilter === "Last 90 Days"}
                        >
                            Last 90 Days
                        </button>

                        <button
                            className={`transaction-date-button ${dateRangeFilter === "This Year" ? "active" : ""}`}
                            onClick={() => dateFiltering("This Year")}
                            aria-pressed={dateRangeFilter === "This Year"}
                        >
                            This Year
                        </button>
                    </div>
                </div>
            </div>

            {/* Column Headings */}
            <div className="transaction-column-headers">
                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("date")}
                >
                    <span>DATE</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("ticker")}
                    title="Reverse sorting order"
                >
                    <span>STOCK</span>
                    <ArrowUpDown size={16}/>
                </button>

                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("type")}
                >
                    <span>TYPE</span>
                    <ArrowUpDown size={16} />
                </button>

                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("shares")}
                    title="Reverse sorting order"
                >
                    <span>SHARES</span>
                    <ArrowUpDown size={13} />
                </button>


                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("price")}
                    title="Reverse sorting order"
                >
                    <span>PRICE</span>
                    <ArrowUpDown size={13} />
                </button>

                <button
                    className="transactions-sort-button"
                    onClick={() => handleSort("transactionValue")}
                    title="Reverse sorting order"
                >
                    <span>TRANSACTION VALUE</span>
                    <ArrowUpDown size={13} />
                </button>

            </div>

            {/* Display each transaction */}
            <div className="transactions-list">
                {sortedTransactions.length === 0 ? (
                    <div className="empty-table-message">
                        No transactions found.
                    </div>
                ) : (
                    <div>
                        {displayedTransactions.map((transaction) => {

                            // Calculate transactions transaction value
                            const transactionValue = transaction.price * transaction.shares;

                            return (
                                <div 
                                    key={transaction.id}
                                    className="detailed-transaction"
                                >
                                    {/* Date */}
                                    <div>
                                        <span>
                                            {formatDate(transaction.date)}
                                        </span>
                                    </div>
                                
                                    {/* Transaction stock ticker */}
                                    <div className="transaction-stock-info">
                                        <button
                                            className="transaction-ticker-button"
                                            onClick={() => setSelectedStock(
                                                stocks.find(stock => stock.ticker === transaction.ticker) ?? null
                                            )}
                                        >
                                            {transaction.ticker}
                                        </button>
                                    </div>

                                    {/* Transaction type */}
                                    <div>
                                        <span className={(transaction.type === "BUY") ? "positive" : "negative"}>
                                            {transaction.type}
                                        </span>
                                    </div>

                                    {/* Amount of shares */}
                                    <div className="transaction-shares">
                                        <span>
                                            {transaction.shares}
                                        </span>
                                    </div>

                                    {/* Current Price */}
                                    <div>
                                        <span>
                                            ${transaction.price.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Transaction Value */}
                                    <div>
                                        <span className={(transaction.type === "SELL") ? "positive" : "negative"}>
                                            {(transaction.type === "SELL") ? "+" : "-"}${transactionValue.toFixed(2)}
                                        </span>
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Pop up dialog for stock inspection */}
            <Modal
                isOpen={selectedStock !== null}
                onClose={() => setSelectedStock(null)}
                title="Stock Overview"
            >
                {selectedStock && (
                    <div className="stock-inspection">

                        {/* Stock identity and current price */}
                        <div className="stock-inspection-header">
                            <div className="stock-inspection-logo">
                                {selectedStock.ticker.charAt(0)}
                            </div>

                            <div className="stock-inspection-identity">
                                <h3>{selectedStock.ticker}</h3>
                                <p>{selectedStock.companyName}</p>
                                <span className="stock-inspection-sector">
                                    {selectedStock.sector.replace(/\b\w/g, char => char.toUpperCase())}
                                </span>
                            </div>

                            <div className="stock-inspection-price">
                                <strong>
                                    ${selectedStock.currentPrice.toFixed(2)}
                                </strong>
                                <span>Current Price</span>
                            </div>
                        </div>

                        {/* Stock statistics */}
                        <div className="stock-inspection-stats">

                            <div className="stock-inspection-stat">
                                <span>Shares Owned</span>
                                <strong>{selectedStock.shares}</strong>
                            </div>

                            <div className="stock-inspection-stat">
                                <span>Average Cost</span>
                                <strong>${selectedStock.averageCost.toFixed(2)}</strong>
                            </div>

                            <div className="stock-inspection-stat">
                                <span>Market Value</span>
                                <strong>
                                    ${(selectedStock.shares * selectedStock.currentPrice).toFixed(2)}
                                </strong>
                            </div>

                            <div className="stock-inspection-stat">
                                <span>Unrealized Gain/Loss</span>
                                <strong className={
                                    selectedStock.currentPrice >= selectedStock.averageCost
                                        ? "positive"
                                        : "negative"
                                }>
                                    {((selectedStock.currentPrice - selectedStock.averageCost)
                                        * selectedStock.shares) >= 0 ? "+" : "-"}$
                                    {Math.abs(
                                        (selectedStock.currentPrice - selectedStock.averageCost)
                                        * selectedStock.shares
                                    ).toFixed(2)}
                                </strong>
                            </div>

                        </div>
                    </div>
                )}
            </Modal>

            {/* Export dialog */}
            <Modal
                isOpen={isExportOpen}
                onClose={() => setIsExportOpen(false)}
                title="Export Transactions"
            >
                <div className="export-dialog">

                    <p>Choose which transactions you want to export.</p>

                    <div className="export-options">

                        <label className={`export-option ${exportFilteredOnly ? "selected" : ""}`}>
                            <input
                                type="radio"
                                name="exportType"
                                checked={exportFilteredOnly}
                                onChange={() => setExportFilteredOnly(true)}
                            />

                            <div className="export-option-content">
                                <strong>Filtered Transactions</strong>
                                <span>
                                    Export transactions matching your current filters.
                                </span>
                            </div>
                        </label>

                        <label className={`export-option ${!exportFilteredOnly ? "selected" : ""}`}>
                            <input
                                type="radio"
                                name="exportType"
                                checked={!exportFilteredOnly}
                                onChange={() => setExportFilteredOnly(false)}
                            />

                            <div className="export-option-content">
                                <strong>All Transactions</strong>
                                <span>
                                    Export your complete transaction history.
                                </span>
                            </div>
                        </label>

                    </div>

                    <div className="export-dialog-actions">
                        <button
                            className="export-cancel-button"
                            onClick={() => setIsExportOpen(false)}
                        >
                            Cancel
                        </button>

                        <button
                            className="export-download-button"
                            onClick={handleExport}
                        >
                            <Download />
                            Download CSV
                        </button>
                    </div>

                </div>
            </Modal>
            
            {/* Pagination controls */}
            <div className="transactions-pagination">

                <select
                    className="pagination-page-size"
                    value={pageSize}
                    onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </select>

                <span className="pagination-info">
                    Showing {startIndex + 1}-{Math.min(endIndex, displayedTransactions.length)}
                    {" "}of {displayedTransactions.length}
                </span>

                <div className="pagination-buttons">

                    <button
                        className="pagination-button"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>

                    <span className="pagination-page">
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        className="pagination-button"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>

                </div>
            </div>

        </div>
    );

}

export default TransactionsTable;