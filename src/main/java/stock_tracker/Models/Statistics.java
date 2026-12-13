package stock_tracker.models;

import java.util.List;

import org.bson.Document;
import org.javatuples.Triplet;

public class Statistics {
    
    /**
     * Helper method to update the stats of a portfolio.
     * @param portfolio given portfolio to update
     */
    public static void updateStats(Document portfolio) {
        // Calculate stats
        @SuppressWarnings("unchecked") List<Document> holdings = (List<Document>) portfolio.get("holdings");
        int shareCount = 0;
        double totalInvested = 0.0;
        for (Document doc : holdings) {
            shareCount += doc.getInteger("shares");
            // Lookup current stock price from API
            StockQuote quote = StockQuote.getQuote(doc.getString("ticker"));
            if (quote == null) {
                return;
            }
            double price = quote.getPrice();
            totalInvested += price * (double) doc.getInteger("shares");
        }

        // Create stocks document
        Document stats = new Document();
        stats.append("stockCount", holdings.size());
        stats.append("shareCount", shareCount);
        stats.append("totalInvested", totalInvested);

        // Update the changes
        portfolio.put("stats", stats);
    }

    /**
     * Sums all stock shares * current price and returns it.
     * @param client the client to use for data retrieval
     * @return returns the portfolio value as a double
     */
    public static double getPortfolioValue(Document client) {
        // Get holdings
        Document portfolio = Portfolio.getPortfolio(client);
        @SuppressWarnings("unchecked") List<Document> holdings = (List<Document>) portfolio.get("holdings");

        // Iterate through holdings to get tickers and get the current value of the stocks
        double portfolioValue = 0.0;
        for (Document stock : holdings) {
            String ticker = stock.getString("ticker");
            int shares = stock.getInteger("shares");

            // Lookup current stock price from API
            StockQuote quote = StockQuote.getQuote(ticker);
            double price = quote.getPrice();

            portfolioValue += price * shares;
        }

        return portfolioValue;
    }

    /**
     * Finds the client's largest holding based on current value * num of shares.
     * @param client the client to use for data
     * @return returns a tuple containing (StockQuote, stock value, shares owned) for the
     * client's largest holding
     */
    public static Triplet<StockQuote, Double, Integer> findLargestHolding(Document client) {
        // Get holdings
        Document portfolio = Portfolio.getPortfolio(client);
        @SuppressWarnings("unchecked") List<Document> holdings = (List<Document>) portfolio.get("holdings");

        // Set first holding to max and get the holding value
        StockQuote largest = StockQuote.getQuote(holdings.get(0).getString("ticker"));
        int shares = holdings.get(0).getInteger("shares");
        double maxValue = largest.getPrice() * shares;
        // Iterate through holdings to get largest holding
        for (Document stock : holdings) {
            String ticker = stock.getString("ticker");

            // Lookup current stock price from API
            StockQuote quote = StockQuote.getQuote(ticker);
            double holdingValue = quote.getPrice() * stock.getInteger("shares");

            // Check for new max
            if (holdingValue > maxValue) {
                largest = quote;
                maxValue = holdingValue;
                shares = stock.getInteger("shares");
            }
        }
        // Create tuple with the StockQuote, the value of the largest holding, and the number of shares owned
        Triplet<StockQuote, Double, Integer> largestHolding = Triplet.with(largest, maxValue, shares);
        return largestHolding;
    }

}