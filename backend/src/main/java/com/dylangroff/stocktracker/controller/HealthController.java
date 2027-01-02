package com.dylangroff.stocktracker.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dylangroff.stocktracker.dto.HealthResponse;


@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public HealthResponse healthCheck() {
        return new HealthResponse("UP", "Stock Tracker backend is running.");
    }
}
