package com.dylangroff.stocktracker.dto;

public record MarketMoverStock(
    String ticker,
    String companyName,
    double price,
    double change,
    double changePercentage, 
    long volume
) {

}