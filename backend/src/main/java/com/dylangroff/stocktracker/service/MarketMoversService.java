
package com.dylangroff.stocktracker.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.web.client.RestClient;

import com.dylangroff.stocktracker.dto.AlphaVantageMarketMoversResponse;
import com.dylangroff.stocktracker.dto.AlphaVantageStock;
import com.dylangroff.stocktracker.dto.MarketMoverStock;
import com.dylangroff.stocktracker.dto.MarketMoversResponse;


@Service
public class MarketMoversService {
    @Value("${alphavantage.api-key}")
    private String apiKey;

    private final RestClient restClient;

    public MarketMoversService(RestClient restClient) {
        this.restClient = restClient;
    }

    /**
     * Gets the live top gainers, top losers, and most active stocks from Alpha Vantage
     * and converts each stock from the three lists into MarketMoverStock.
     * @return returns a MarketMoversResponse object containing up to date stock info
     */
    @Cacheable(cacheNames = "marketMovers")
    public MarketMoversResponse getLiveMarketMovers() {
        AlphaVantageMarketMoversResponse response = fetchMarketMovers();

        // check for unexpected result causing at least one list to be null
        if (response == null ||
            response.topGainers() == null ||
            response.topLosers() == null ||
            response.mostActivelyTraded() == null) {
        
            throw new IllegalStateException(
                "Alpha Vantage API error: " +
                (response == null ? "Empty response" :
                response.note() != null ? response.note() :
                response.information() != null ? response.information() :
                response.errorMessage() != null ? response.errorMessage() :
                "Unexpected API response")
            );
        }

        return new MarketMoversResponse(
            convertStocks(response.topGainers()),
            convertStocks(response.topLosers()),
            convertStocks(response.mostActivelyTraded())
        );
    }

    /**
     * Fetches the market movers from AlphaVantage.
     * @return returns the raw JSON as a AlphaVantageMarketMoversResponse object
     */
    public AlphaVantageMarketMoversResponse fetchMarketMovers() {
        // temp test to ensure caching works
        // System.out.println("Fetching market movers from Alpha Vantage...");

        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/query")
                        .queryParam("function", "TOP_GAINERS_LOSERS")
                        .queryParam("apikey", apiKey)
                        .build())
                .retrieve()
                .body(AlphaVantageMarketMoversResponse.class);
    }

    /**
     * Sample get function.
     * @return returns a MarketMoversResponse stub
     */
    public MarketMoversResponse getMarketMovers() {

        return new MarketMoversResponse(
            List.of(
                new MarketMoverStock(
                    "AAPL",
                    "Apple Inc.",
                    195.50,
                    2.30,
                    1.19,
                    45000000
                )
            ),
            List.of(
                new MarketMoverStock(
                    "MSFT",
                    "Microsoft Corporation",
                    410.25,
                    -3.50,
                    -0.85,
                    22000000
                )
            ),
            List.of(
                new MarketMoverStock(
                    "NVDA",
                    "NVIDIA Corporation",
                    145.75,
                    4.25,
                    3.00,
                    55000000
                )
            )
        );
    }

    /**
     * Helper method to convert all AlphaVantageStocks from the market movers into MarketMoverStocks.
     * @param stocks list of AlphaVantageStock objects
     * @return returns a list of MarketMoverStock objects that we can interact with
     */
    private List<MarketMoverStock> convertStocks(
        List<AlphaVantageStock> stocks) {

        return stocks.stream()
                .map(this::convertStock)
                .toList();
    }

    /**
     * Helper method to convert Alpha Vantage stocks into the stock object our code expects.
     * @param stock an AlphaVantageStock object
     * @return returns a MarketMoverStock that we can interact with
     */
    private MarketMoverStock convertStock(AlphaVantageStock stock) {
        return new MarketMoverStock(
            stock.ticker(),
            stock.ticker(), // Temporary company name
            Double.parseDouble(stock.price()),
            Double.parseDouble(stock.changeAmount()),
            Double.parseDouble(
                stock.changePercentage().replace("%", "")
            ),
            Long.parseLong(stock.volume())
        );
    }
}
