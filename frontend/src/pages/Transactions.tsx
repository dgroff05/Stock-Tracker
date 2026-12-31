import TransactionsTable from "../components/transactions/TransactionsTable";
import { transactions, stocks } from "../data/mockData";



function Transactions() {


    return (
        <div className="transactions-page">

            {/* Transactions table */}
            <TransactionsTable
                transactions={transactions}
                stocks={stocks}
            />
        </div>
    )
}

export default Transactions;