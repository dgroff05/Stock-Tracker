package stock_tracker.models;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import io.github.cdimascio.dotenv.Dotenv;
import java.util.Scanner;

// MongoDB imports
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoDatabase;
/**Connect to a collection**/
import com.mongodb.client.MongoCollection;
/**Create Document Objects**/
import org.bson.Document;

// Create BasicDBObject
// import com.mongodb.BasicDBObject;
import org.bson.types.ObjectId;

/** Imports I might use later
// Create Bson Objects (e.g. Bson filters)
import org.bson.conversions.Bson;
// delete() and deleteOne() methods return DeleteResult Object
import com.mongodb.client.result.DeleteResult;
// eq method returns a Bson filter that tests if arg1 = arg2
import static com.mongodb.client.model.Filters.eq;
// Create Cursor Object to visit all documents in one query result
import com.mongodb.client.MongoCursor;
*/

public class Portfolio {

    /**
     * Method to lookup a quote for any stock in the Alpha Vantage API and print it.
     */
    public static void lookup() {
        // Prompt for stock
        String ticker;
        while (true) {
            System.out.println("Enter the stock's ticker: ");
            ticker = input.nextLine().trim().toUpperCase();
            if (ticker.length() < 1 || ticker.length() > 5) System.out.println("Invalid ticker.");
            else break;
        }

        // Create StockQuote object and print it
        StockQuote quote = StockQuote.getQuote(ticker);
        System.out.println(quote.toString());
    }

    /**
     * Getter method to retrieve the client's portfolio document.
     * @param client is the client document to used to get linked portfolio
     * @return the client's portfolio document
     */
    public static Document getPortfolio(Document client) {
        // Get userId 
        ObjectId userId = client.getObjectId("_id");

        // Connect to the collection
        MongoCollection<Document> portfolios = database.getCollection("portfolios");

        // Find portfolio
        Document portfolio = portfolios.find(new Document("userId", userId)).first();

        // Create portfolio if it doesn't exist
        if (portfolio == null) {
            portfolio = new Document("userId", userId);
            portfolio.append("holdings", new ArrayList<Document>());
            portfolio.append("stats", new Document());
            portfolios.insertOne(portfolio);
            System.out.println("New portfolio created.");
        }

        return portfolio;
    }


    /**
     * This method inserts new holdings into the client's portfolio, updates current holdings if it already exists,
     * updates portfolio stats, and updates transaction history.
     * @param client is the user's document
     * @return bool tracking success
     */
    public static boolean insert(Document client) {
        // Get client's portfolio, transactions, and userId
        Document portfolio = getPortfolio(client);
        List<Document> transactionHistory = Transactions.getTransactionHistory(client);
        Document transactionsDoc = Transactions.getTransactions(client);
        ObjectId userId = client.getObjectId("_id");

        // Connect to collections
        MongoCollection<Document> portfolios = database.getCollection("portfolios");
        MongoCollection<Document> transactions = database.getCollection("transactions");

        // Prompt for new stock
        String ticker;
        while (true) {
            System.out.println("Enter the stock's ticker: ");
            ticker = input.nextLine().trim().toUpperCase();
            if (ticker.length() < 1 || ticker.length() > 5) System.out.println("Invalid ticker.");
            else break;
        }
        int shares;
        while (true) {
            System.out.println("Enter the number of shares to buy: ");
            shares = Integer.parseInt(input.nextLine());
            if (shares <= 0) System.out.println("Invalid number of shares.");
            else break;
        }
        // Lookup current stock price from API
        StockQuote quote = StockQuote.getQuote(ticker);
        if (quote == null) {
            return false;
        }
        double price = quote.getPrice();

        // Check for pre-existing stock in portfolio
        boolean updated = false;
        @SuppressWarnings("unchecked") List<Document> holdings = (List<Document>) portfolio.get("holdings");
        for (Document doc : holdings) {
            if (doc.getString("ticker").equals(ticker)) {
                // Update stock
                double currentPrice = doc.getDouble("avgPrice");
                int currentShares = doc.getInteger("shares");
                int newShares = currentShares + shares;
                double newPrice = ((currentPrice * currentShares) + (shares * price)) / (double) newShares;
                // Round to two decimal places
                newPrice = Math.round(newPrice * 100.0) / 100.0;
                doc.put("shares", newShares);
                doc.put("price", newPrice);

                // Save updates to holding
                portfolios.replaceOne(new Document("userId", userId), portfolio);

                updated = true;
                break;
            }
        }
        // If no pre-existing stock
        if (!updated) {
            // Create document for new stock
            Document newStock = new Document("ticker", ticker);
            newStock.append("shares", shares);
            newStock.append("avgPrice", price);

            // Insert new stock and save it
            holdings.add(newStock);
            portfolios.replaceOne(new Document("userId", userId), portfolio);
        }

        // Update portfolio stats
        Statistics.updateStats(portfolio);

        // Create new transaction document
        Document transaction = new Document("type", "BUY");
        transaction.append("ticker", ticker);
        transaction.append("shares", shares);
        transaction.append("price", price);
        transaction.append("timestamp", LocalDateTime.now().toString());

        // Update transaction history and save
        transactionHistory.add(transaction);
        transactions.replaceOne(new Document("userId", userId), transactionsDoc);

        // return success
        return true;
    }


    /**
     * This method deletes shares of holdings, deletes holdings if all shares are sold,
     * updates client portfolio stats, and updates client transaction history.
     * @param client is the user's Document
     * @return bool tracking success
     */
    public static boolean delete(Document client) {
        // Get client's portfolio, transactions, and userId
        Document portfolio = getPortfolio(client);
        List<Document> transactionHistory = Transactions.getTransactionHistory(client);
        Document transactionsDoc = Transactions.getTransactions(client);
        ObjectId userId = client.getObjectId("_id");

        // Connect to collections
        MongoCollection<Document> portfolios = database.getCollection("portfolios");
        MongoCollection<Document> transactions = database.getCollection("transactions");

        // Prompt for stock
        String ticker;
        while (true) {
            System.out.println("Enter the stock's ticker: ");
            ticker = input.nextLine().trim().toUpperCase();
            if (ticker.length() < 1 || ticker.length() > 5) System.out.println("Invalid ticker.");
            else break;
        }
        int shares;
        while (true) {
            System.out.println("Enter the number of shares to be sold: ");
            shares = Integer.parseInt(input.nextLine());
            if (shares <= 0) System.out.println("Invalid number of shares.");
            else break;
        }
        // Lookup current stock price from API
        StockQuote quote = StockQuote.getQuote(ticker);
        if (quote == null) {
            return false;
        }
        double price = quote.getPrice();

        // Find stock in portfolio
        boolean found = false;
        @SuppressWarnings("unchecked") List<Document> holdings = (List<Document>) portfolio.get("holdings");
        Iterator<Document> iter = holdings.iterator();
        while (iter.hasNext()) {
            Document doc = iter.next();

            // Check for ticker match
            if (doc.getString("ticker").equals(ticker)) {
                // Update stock
                int currentShares = doc.getInteger("shares");
                // Ensure shares to sell is not > than current shares
                while (true) {
                    if (currentShares < shares) {
                        System.out.println("Can not sell more shares than what is owned.");
                        System.out.println("Please enter a new number of shares to sell (max: " + currentShares + "): ");
                        shares = Integer.parseInt(input.nextLine());
                    }
                    else break;
                }
                if (currentShares - shares == 0) iter.remove();
                else doc.put("shares", currentShares - shares);

                // Save updates to holding
                portfolios.replaceOne(new Document("userId", userId), portfolio);

                found = true;
                break;
            }
        }

        // Breaks out of method if stock isn't found
        if (!found) return false;

        // Update portfolio stats
        Statistics.updateStats(portfolio);

        // Create new transaction document
        Document transaction = new Document("type", "SELL");
        transaction.append("ticker", ticker);
        transaction.append("shares", shares);
        transaction.append("price", price);
        transaction.append("timestamp", LocalDateTime.now().toString());

        // Update transaction history and save
        transactionHistory.add(transaction);
        transactions.replaceOne(new Document("userId", userId), transactionsDoc);

        // return success
        return true;
    }


    /** connect to the database using the URI I got form MongoDB **/
    private static final Dotenv dotenv = Dotenv.load();
	private static final String uri = dotenv.get("MONGO_URI");
	private static MongoClient connection = MongoClients.create(uri);
    private static MongoDatabase database = connection.getDatabase("stocks");

    // Scanner
    private static Scanner input = new Scanner(System.in);
}
