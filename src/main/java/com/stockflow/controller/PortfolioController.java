package com.stockflow.controller;

import com.stockflow.dto.PortfolioResponse;
import com.stockflow.service.PortfolioService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {

    private final PortfolioService portfolioService;

    public PortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    /**
     * Endpoint to fetch current portfolio holdings with live calculated values
     * (currentValue and unrealizedProfitLoss).
     * GET /api/portfolio
     */
    @GetMapping
    public ResponseEntity<List<PortfolioResponse>> getPortfolio() {
        return ResponseEntity.ok(portfolioService.getAllHoldings());
    }
}
