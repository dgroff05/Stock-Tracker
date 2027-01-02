package com.dylangroff.stocktracker.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record AlphaVantageStock(
    String ticker,
    String price,

    // tells JSON how to match var names since AlphaVantage uses snake case

    @JsonProperty("change_amount")
    String changeAmount,

    @JsonProperty("change_percentage")
    String changePercentage,

    String volume
) {}