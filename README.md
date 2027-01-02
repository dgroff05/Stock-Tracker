
# Stock Tracker

A full-stack stock tracking and investment management application built with React, TypeScript, Java, and Spring Boot. Stock Tracker provides portfolio insights, market data, investment analytics, and tools for exploring stocks.

## Features

### Portfolio Management
- View portfolio holdings and current market values.
- Track individual stock positions, cost basis, and unrealized gains and losses.
- Review portfolio allocation and performance.

### Investment Analytics
- Visualize portfolio performance over time.
- Analyze sector allocation and portfolio diversification.
- Review trading activity and risk metrics.

### Explore Stocks
- Search for stocks by ticker or company name.
- View a market overview.
- Explore top market gainers, top market losers, and most actively traded stocks.
- Retrieve market mover data through the Alpha Vantage API.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI & Charts | CSS, Recharts, Lucide React |
| Backend | Java, Spring Boot, Spring MVC |
| API Integration | Alpha Vantage REST API |
| Caching | Spring Cache, Caffeine |
| Build Tools | Maven, npm |

## Application Architecture

```text
Stock-Tracker/
│
├── frontend/                  # React + TypeScript application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── utils/
│   │   └── css/
│   └── package.json
│
├── backend/                   # Spring Boot REST API
│   ├── src/main/java/
│   └── pom.xml
│
├── package.json               # Root development scripts
├── package-lock.json
└── StockTracker.env           # Local environment variables
```

The React frontend communicates with the Spring Boot backend through REST endpoints. The backend retrieves external market data from Alpha Vantage, transforms it into frontend-friendly response objects, and caches market mover responses to reduce unnecessary API requests.

## Getting Started

### Prerequisites

- Node.js and npm
- Java 25
- Alpha Vantage API key

### Environment Variables

Create a `StockTracker.env` file in the repository root.

```env
MONGO_URI=your_mongodb_connection_string
EMAIL_ADDRESS=your_email_address
EMAIL_PASSWORD=your_email_password
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key
```

Never commit this file or expose your credentials publicly.

### Install Dependencies

From the repository root:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

### Run the Applications

From the repository root:

```bash
npm run dev
```

This starts both the React development server and Spring Boot backend concurrently.

Default development addresses:

| Application | Address |
|---|---|
| React Frontend | http://localhost:5173 |
| Spring Boot Backend | http://localhost:8080 |

The market movers API endpoint is:

```http
GET /api/market/movers
```

### Run Applications Individually

Frontend:

```bash
cd frontend
npm run dev
```

Backend:

```bash
cd backend
./mvnw spring-boot:run
```

## API Integration

Stock Tracker uses the Alpha Vantage API to retrieve market mover information, including:

- Top gainers
- Top losers
- Most actively traded stocks

The Spring Boot backend converts the external API response into structured Java DTOs before returning JSON to the frontend.

Spring Cache and Caffeine are used to cache market mover responses and reduce repeated external API requests.

## Future Improvements

- Expand REST API coverage for portfolio and transaction management.
- Integrate MongoDB with the Spring Boot backend.
- Implement user authentication.
- Expand stock search and individual stock details.
- Add additional market data and investment analytics.

## License

This project is intended for educational and portfolio purposes.
