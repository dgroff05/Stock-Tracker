/* 
  File Name  : StockTrackerCLI.java
  Author     : Dylan Groff
  Description: Stock Tracker is a console-based portfolio management application
  built with Java and MongoDB. Users can register/login securely,
  buy and sell stocks, track portfolio holdings, view transaction
  history, and monitor portfolio statistics such as total shares,
  total invested value, and number of holdings.
 
  The application uses MongoDB for persistent storage and models
  portfolios, transaction histories, and user accounts using
  embedded documents, linking, and collections.
*/
package stock_tracker;

// Model imports
import stock_tracker.models.Authentication;
import stock_tracker.models.Email;
import stock_tracker.models.Portfolio;
import stock_tracker.models.Transactions;

// java imports
import java.util.Scanner;

/**Create Document Objects**/
import org.bson.Document;

/**
 * Class for all Stock Tracker code
 */
public class StockTrackerCLI {
    public static void main( String[] args ) {
        //System.out.println("Connected to MongoDB!");

        // Print intro
        System.out.println("Welcome to the Stock Tracker!");

        // Login/register
        Document client;
        while (true) {
            System.out.println("Type 'register' or 'login': ");
            String action = input.nextLine();
            if (action.equalsIgnoreCase("register")) {
                client = Authentication.register();
                break;
            } else if (action.equalsIgnoreCase("login")) {
                client = Authentication.login();
                break;
            } else {
                System.out.println("Invalid option.");
            }
        }
        System.out.println("Welcome back, " + client.getString("name") + "!");

        // Start command loop
        System.out.println("Type 'help' to see a list of commands.");
        while (true) {
            switch (input.nextLine()) {
                case "help" -> printHelp();
                case "buy" -> {
                    boolean success = Portfolio.insert(client);
                    if (success) System.out.println("Buy successful!");
                    else System.out.println("Buy failed!");
                }
                case "sell" -> {
                    boolean success = Portfolio.delete(client);
                    if (success) System.out.println("Sell successful!");
                    else System.out.println("Sell failed!");
                }
                case "stats" -> {
                    Document portfolio = Portfolio.getPortfolio(client);
                    Document stats = (Document) portfolio.get("stats");
                    System.out.println("Stock Count: " + stats.getInteger("stockCount"));
                    System.out.println("Total Shares: " + stats.getInteger("shareCount"));
                    System.out.println("Total Invested: $" + stats.getDouble("totalInvested"));
                }
                case "transactions" -> Transactions.printTransactionHistory(client);
                case "lookup" -> Portfolio.lookup();
                case "email" -> Email.emailMonthlyReport(client);
                case "quit" -> {
                    // close connections
                    input.close();

                    return;
                }
                default -> System.out.println("invalid choice.");
            }
        }
    }    

    /**
     * List of commands to print for the user.
     */
    private static void printHelp() {
        System.out.println("Type 'buy' to add shares of a stock to your portfolio.");
        System.out.println("Type 'sell' to sell shares of a stock from your portfolio.");
        System.out.println("Type 'stats' to see your portfolio stats.");
        System.out.println("Type transactions to see portfolio transaction history.");
        System.out.println("Type 'lookup' to see lookup a stock.");
        System.out.println("Type 'email' to be emailed a Portfolio Report.");
        System.out.println("Type 'quit' to exit the stock tracker.");
    }

    //Scanner 
    private static Scanner input = new Scanner(System.in);
}