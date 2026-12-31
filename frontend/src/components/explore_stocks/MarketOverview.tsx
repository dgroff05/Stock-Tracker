import "../explore_stocks/MarketOverview.css";

interface MarketOverviewProps {

}

function MarketOverview({}: MarketOverviewProps) {

    return (
        <div className="market-overview-card">
            <h3>Market Overview</h3>

            <div className="market-overview-stats">

                <div className="market-index">
                    <p className="market-index-name">S&P 500</p>
                    <strong className="market-index-value">—</strong>
                    <p className="market-index-change">Awaiting market data</p>
                </div>

                <div className="market-index">
                    <p className="market-index-name">NASDAQ</p>
                    <strong className="market-index-value">—</strong>
                    <p className="market-index-change">Awaiting market data</p>
                </div>

                <div className="market-index">
                    <p className="market-index-name">DOW JONES</p>
                    <strong className="market-index-value">—</strong>
                    <p className="market-index-change">Awaiting market data</p>
                </div>

            </div>
        </div>
    );
}

export default MarketOverview;