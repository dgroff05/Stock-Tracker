package com.dylangroff.stocktracker.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dylangroff.stocktracker.dto.MarketMoversResponse;
import com.dylangroff.stocktracker.service.MarketMoversService;
import com.dylangroff.stocktracker.dto.AlphaVantageMarketMoversResponse;


@RestController
@RequestMapping("/api")
public class MarketMoversController {
    private final MarketMoversService marketMoversService;
    
    // construtor
    public MarketMoversController(MarketMoversService marketMoversService) {
        this.marketMoversService = marketMoversService;
    }

    @GetMapping("/market/movers/raw")
    public AlphaVantageMarketMoversResponse rawMarketMovers() {
        return marketMoversService.fetchMarketMovers();
    }

    @GetMapping("/market/movers")
    public MarketMoversResponse marketMovers() {
        return marketMoversService.getLiveMarketMovers();
    }
}

