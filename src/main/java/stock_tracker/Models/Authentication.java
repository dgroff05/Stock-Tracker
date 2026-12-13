package stock_tracker.models;

import java.time.LocalDate;
import java.util.Scanner;

import org.bson.Document;
import org.mindrot.jbcrypt.BCrypt;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;

import io.github.cdimascio.dotenv.Dotenv;

public class Authentication {
    /**
     * 
     */
    public static Document login() {

        while (true) {
            // Prompt for username and password
            System.out.println("Username: ");
            String username = input.nextLine();
            System.out.println("Password: ");
            String password = input.nextLine();
        
            // Connect to the collection "clients"
		    MongoCollection<Document> clients = database.getCollection("clients");

            // Find client
            Document client = new Document("username", username);
            Document found = (Document) clients.find(client).first();
            if (found != null) {
                // Get stored hash
                String storedHash = found.getString("password");

                // Compare entered password to stored hash
                if (BCrypt.checkpw(password, storedHash)) {
                    System.out.println("Login successful!");
                    return found;
                } else {
                    System.out.println("Invalid password.");
            }
            } else {
                System.out.println("User not found.");
            }
        }
    }

    /**
     * 
     */
    public static Document register() {
        // Connect to the collection "clients" and insert new user
		MongoCollection<Document> clients = database.getCollection("clients");

        // Prompt for registration info
        System.out.println("Enter your first name: ");
        String name = input.nextLine().trim();
        String email;
        while (true) {
            System.out.println("Enter your email: ");
            email = input.nextLine();

            // Check email format
            if (!email.contains("@")) {
                System.out.println("Invalid email.");
                continue;
            }

            // Check if email already exists
            Document existingEmail = clients.find(new Document("email", email)).first();
            if (existingEmail != null) System.out.println("Email already exists.");
            else break;
        }
        String username;
        while (true) {
            System.out.println("Enter a username: ");
            username = input.nextLine();
            Document existingUser = clients.find(new Document("username", username)).first();
            if (existingUser != null) System.out.println("Username already exists.");
            else break;
        }
        String password1;
        while (true) {
            System.out.println("Enter password (must be at least 8 characters): ");
            password1 = input.nextLine();
            System.out.println("Re-enter password: ");
            String password2 = input.nextLine();
            if (password1.equals(password2) && password1.length() >= 8) break;
            else System.out.println("Passwords must be the same and at least 8 characters long. ");
        }
        // Save for future implementation
        // System.out.println("Receive monthly email updates? (y/n)");
        // boolean monthlyEmails = input.nextLine().trim().equalsIgnoreCase("y");

        
        // Create document for new user
        Document client = new Document("username", username);
        client.append("password", BCrypt.hashpw(password1, BCrypt.gensalt()));
        client.append("name", name);
        client.append("email", email);
        // Save for later implementation
        //client.append("monthlyEmails", monthlyEmails);
        client.append("createdAt", LocalDate.now().toString());
        
        // insert new user
        clients.insertOne(client);

        return client;
    }

    /** connect to the database using the URI I got form MongoDB **/
    private static final Dotenv dotenv = Dotenv.load();
	private static final String uri = dotenv.get("MONGO_URI");
	private static MongoClient connection = MongoClients.create(uri);
    private static MongoDatabase database = connection.getDatabase("stocks");

    // Scanner
    private static Scanner input = new Scanner(System.in);
}
