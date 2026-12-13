import StockCard from "./components/StockCard"

function App() {
  return (
    <div>
    <h1>My Portfolio</h1>

    <StockCard
        ticker="AAPL"
        companyName="Apple Inc."
        price={250.50}
    />

    <StockCard
        ticker="MSFT"
        companyName="Microsoft"
        price={450.00}
    />
</div>
  )
}

export default App
