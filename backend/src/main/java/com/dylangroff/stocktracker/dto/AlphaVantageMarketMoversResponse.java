package com.dylangroff.stocktracker.dto;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonProperty;

public record AlphaVantageMarketMoversResponse(
    String metadata,

    // tells JSON how to match var names since Alpha Vantage uses snake case
    @JsonProperty("last_updated")
    String lastUpdated,

    @JsonProperty("top_gainers")
    List<AlphaVantageStock> topGainers,

    @JsonProperty("top_losers")
    List<AlphaVantageStock> topLosers,

    @JsonProperty("most_actively_traded")
    List<AlphaVantageStock> mostActivelyTraded,

    // properties to handle misc info from API call
    @JsonProperty("Note")
    String note,

    @JsonProperty("Information")
    String information,

    @JsonProperty("Error Message")
    String errorMessage
) {}