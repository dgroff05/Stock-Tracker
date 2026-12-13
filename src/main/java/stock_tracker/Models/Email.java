package stock_tracker.models;

import java.time.LocalDateTime;
import java.util.Properties;

import org.bson.Document;
import org.javatuples.Triplet;

import io.github.cdimascio.dotenv.Dotenv;
import jakarta.mail.Authenticator;
import jakarta.mail.Message;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;

public class Email {
     /**
     * Helper method to send emails to the users using Jakarta Mail.
     * @param client the client to send to
     * @throws Exception
     */
    public static void emailMonthlyReport(Document client) {
        // get client email
        String email = client.getString("email");

        // Get authentication info
        final String senderEmail = dotenv.get("EMAIL_ADDRESS");
        final String appPassword = dotenv.get("EMAIL_PASSWORD");
        
        Properties props = new Properties();

        // Enable authentication
        props.put("mail.smtp.auth", "true");
        // Enable encryption
        props.put("mail.smtp.starttls.enable", "true");
        // Put Gmail server address
        props.put("mail.smtp.host", "smtp.gmail.com");
        // Put Gmail SMTP port 587
        props.put("mail.smtp.port", "587");

        // Connect to Gmail
        Session session = Session.getInstance(props,
            new Authenticator() {
                protected PasswordAuthentication getPasswordAuthentication() {
                    return new PasswordAuthentication(
                        senderEmail,
                        appPassword
                    );
                }
            });

        // Form message
        try {
            String body = buildMonthlyReport(client);
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(senderEmail));
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(email));
            message.setSubject("Portfolio Report");
            message.setContent(body, "text/html");

            Transport.send(message);
            System.out.println("Email successfully sent.");
        } catch (Exception e) {
            System.out.println("Email failed.");
        }
    }

    /**
     * Function to build the monthly report to be emailed to the client.
     * @param client the client to use to fetch the data
     * @return returns a String of the report.
     */
    private static String buildMonthlyReport(Document client) {
        // Get user stats
        Document portfolio = Portfolio.getPortfolio(client);
        Document stats = (Document) portfolio.get("stats");

        // Build monthly report string
        StringBuilder report = new StringBuilder();
        //Build intro
        report.append("<html lang=\"en\">");
        report.append("<head><title>Monthly Portfolio Report</title></head></html>");
        report.append("<body>");
        report.append("Hello, " + client.getString("name"));
        // Build stats section
        report.append("<h1><u>Portfolio Summary</u></h1><br>");
        report.append("Stock Count: " + stats.getInteger("stockCount") + "<br>" );
        report.append("Total Shares: " + stats.getInteger("shareCount") + "<br>");
        double invested = stats.getDouble("totalInvested");
        report.append("Total Invested: $" + String.format("%.2f", invested) + "<br><br>");
        double portfolioValue = Statistics.getPortfolioValue(client);
        double gainLoss = portfolioValue - stats.getDouble("totalInvested");
        double gainPercent = (gainLoss / invested) * 100.0;
        report.append("Current Portfolio Value: $" + String.format("%.2f", portfolioValue) + "<br>");
        report.append("Unrealized Gain/Loss: " + String.format("%.2f", gainLoss) + "(" + String.format("%.2f", gainPercent) + ")" + "<br><br>");
        // Build largest holding section
        report.append("<h1><u>Largest Holding</u></h1><br>");
        Triplet<StockQuote, Double, Integer> largestHolding = Statistics.findLargestHolding(client);
        String ticker = largestHolding.getValue0().getSymbol();
        double value = largestHolding.getValue1();
        int shares = largestHolding.getValue2();
        report.append(ticker + "<br>" + shares + " shares<br>MarketValue: $" + String.format("%.2f", value) + "<br><br>");
        // Build transactions section
        report.append("<h1><u>Latest Transactions</u></h1><br>");
        report.append(Transactions.getMonthlyTransactions(client));

        // Build outro
        report.append("<br>Report generated " + LocalDateTime.now());
        report.append("</body></html>");
        
        return report.toString();
    }

    // global vars
    private static final Dotenv dotenv = Dotenv.load();
}
