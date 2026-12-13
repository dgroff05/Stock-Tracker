package stock_tracker.models;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

import org.bson.Document;
import org.bson.types.ObjectId;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;

import io.github.cdimascio.dotenv.Dotenv;

public class Transactions {
    
    /**
     * Getter method to retrieve client transaction document.
     * @param client is the client used to get transaction document
     * @return the client's transaction document
     */
    public static Document getTransactions(Document client) {
        // Get userId 
        ObjectId userId = client.getObjectId("_id");

        // Connect to the collection
        MongoCollection<Document> transactions = database.getCollection("transactions");

        // Find the client's transactions
        Document clientTransactions = transactions.find(new Document("userId", userId)).first();

        // Create transaction history if it doesn't exist
        if (clientTransactions == null) {
            clientTransactions = new Document("userId", userId);
            clientTransactions.append("transactions", new ArrayList<Document>());
            transactions.insertOne(clientTransactions);
            System.out.println("New transaction history created.");
        }

        return clientTransactions;
    }

    /**
     * Getter method to retrieve the list of client transactions.
     * @param client the client used to get the transaction list
     * @return the client's transaction list
     */
    public static List<Document> getTransactionHistory(Document client) {
        // Get client transactions 
        Document clientTransactions = getTransactions(client);

        // Suppress unchecked casting warning and return the ArrayList of transactions
        @SuppressWarnings("unchecked") List<Document> transactionHistory = (List<Document>) clientTransactions.get("transactions");
        return transactionHistory;
    }

    /**
     * Helper method to get the five most recent transactions.
     * @param client the client to get the transactions from
     * @return return a String of the transactions
     */
    public static String getMonthlyTransactions(Document client) {
        // Get transaction histroy
        List<Document> transactions = getTransactionHistory(client);
    
        // Get previous month
        LocalDateTime oneMonthAgo = LocalDateTime.now().minusMonths(1);

        // Build string based on transactions during the month
        StringBuilder result = new StringBuilder();
        for (Document transaction : transactions) {
            // Get transaction date
            LocalDateTime transactionDate = LocalDateTime.parse(transaction.getString("timestamp"));
            if (transactionDate.isAfter(oneMonthAgo))
                result.append(transaction.getString("timestamp")
                + " | "
                + transaction.getString("type")
                + " | "
                + transaction.getInteger("shares")
                + " shares of "
                + transaction.getString("ticker")
                + " at $"
                + transaction.getDouble("price") + "\n");
        }
        
        return result.toString();
    }

    /**
     * Prints the transactions of a client from a given length of time.
     * @param client the client to get the transactions from
     */
    public static void printTransactionHistory(Document client) {
        // Get client transaction history
        List<Document> transactionHistory = getTransactionHistory(client);

        while (true) {
            // Get user's choice
            System.out.println("Enter 'YTD' for year to date, 'range' for a range, or 'month' to get last month: ");
            String choice = input.nextLine().trim().toLowerCase();
            switch (choice) {
                case "month" -> {
                    // Prints if transaction is in the past month
                    System.out.println(getMonthlyTransactions(client));
                    return;
                }
                case "range" -> {
                    // Prints if transaction is in the range inclusively
                    System.out.println("Enter the start date (yyyy-mm-dd): ");
                    LocalDateTime start = LocalDate.parse(input.nextLine()).atStartOfDay();
                    System.out.println("Enter the end date (yyyy-mm-dd): ");
                    LocalDateTime end = LocalDate.parse(input.nextLine()).atTime(23, 59, 59);
                    for (Document transaction : transactionHistory) {
                        LocalDateTime transactionDate = LocalDateTime.parse(transaction.getString("timestamp"));
                        if (!transactionDate.isBefore(start) && !transactionDate.isAfter(end)) {
                            printTransaction(transaction);
                        }
                    }

                    return;
                }
                case "ytd" -> {
                    // Prints if transaction is within the year
                    LocalDateTime startOfYear = LocalDate.now().withDayOfYear(1).atStartOfDay();
                    for (Document transaction : transactionHistory) {
                        LocalDateTime transactionDate = LocalDateTime.parse(transaction.getString("timestamp"));
                        if (!transactionDate.isBefore(startOfYear)) {
                            printTransaction(transaction);
                        }
                    }
                    return;
                }
                case "all" -> {
                    // Prints all transactions
                    for (Document transaction : transactionHistory)
                        printTransaction(transaction);
                    return;
                }
                default -> {
                    System.out.println("Invalid option");
                }
            }
        }
    }

    /**
     * Helper to print transactions.
     * @param transaction transaction Document to be printed
     */
    private static void printTransaction(Document transaction) {
        System.out.println(
            transaction.getString("timestamp")
            + " | "
            + transaction.getString("type")
            + " | "
            + transaction.getInteger("shares")
            + " shares of "
            + transaction.getString("ticker")
            + " at $"
            + transaction.getDouble("price")
        );
    }

    /** connect to the database using the URI I got form MongoDB **/
    private static final Dotenv dotenv = Dotenv.load();
	private static final String uri = dotenv.get("MONGO_URI");
	private static MongoClient connection = MongoClients.create(uri);
    private static MongoDatabase database = connection.getDatabase("stocks");

    //Scanner
    private static Scanner input = new Scanner(System.in);
}
