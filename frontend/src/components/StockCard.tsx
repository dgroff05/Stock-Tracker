interface StockCardProps {
    ticker: string;
    companyName: string;
    price: number;
}

function StockCard({
    ticker,
    companyName,
    price
}: StockCardProps) {

    return (
        <div className="stock-card">
            <h2>{ticker}</h2>
            <p>{companyName}</p>
            <h3>${price.toFixed(2)}</h3>
        </div>
    );
}

export default StockCard;