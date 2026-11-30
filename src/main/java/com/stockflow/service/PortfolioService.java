package com.stockflow.service;

import com.stockflow.dto.PortfolioResponse;
import com.stockflow.model.Portfolio;
import com.stockflow.model.Stock;
import com.stockflow.repository.PortfolioRepository;
import com.stockflow.repository.StockRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class PortfolioService {

    private final PortfolioRepository portfolioRepository;
    private final StockRepository stockRepository;

    public PortfolioService(PortfolioRepository portfolioRepository, StockRepository stockRepository) {
        this.portfolioRepository = portfolioRepository;
        this.stockRepository = stockRepository;
    }

    /**
     * Retrieve all current stock holdings with live calculations:
     * currentValue = currentPrice * quantity
     * unrealizedProfitLoss = (currentPrice - averageBuyPrice) * quantity
     */
    public List<PortfolioResponse> getAllHoldings() {
        List<Portfolio> holdings = portfolioRepository.findAll();
        List<PortfolioResponse> responseList = new ArrayList<>();

        for (Portfolio holding : holdings) {
            Optional<Stock> stockOpt = stockRepository.findBySymbol(holding.getSymbol());
            double currentPrice = stockOpt.map(Stock::getCurrentPrice).orElse(holding.getAverageBuyPrice());
            double currentValue = currentPrice * holding.getQuantity();
            double unrealizedProfitLoss = (currentPrice - holding.getAverageBuyPrice()) * holding.getQuantity();

            responseList.add(new PortfolioResponse(
                holding.getSymbol(),
                holding.getQuantity(),
                holding.getAverageBuyPrice(),
                currentPrice,
                currentValue,
                unrealizedProfitLoss
            ));
        }

        return responseList;
    }

    /**
     * Helper to find raw portfolio holding by symbol.
     */
    public Optional<Portfolio> getHoldingBySymbol(String symbol) {
        return portfolioRepository.findBySymbol(symbol);
    }
}
