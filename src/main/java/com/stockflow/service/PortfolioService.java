package com.stockflow.service;

import com.stockflow.dto.PortfolioResponse;
import com.stockflow.model.Portfolio;
import com.stockflow.model.Stock;
import com.stockflow.repository.PortfolioRepository;
import com.stockflow.repository.StockRepository;
import com.stockflow.util.MoneyUtils;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PortfolioService {

    private final PortfolioRepository portfolioRepository;
    private final StockRepository stockRepository;

    public PortfolioService(PortfolioRepository portfolioRepository, StockRepository stockRepository) {
        this.portfolioRepository = portfolioRepository;
        this.stockRepository = stockRepository;
    }

    /**
     * Retrieve all current stock holdings with calculated valuation and unrealized P/L:
     * currentValue = currentPrice * quantity
     * unrealizedProfitLoss = (currentPrice - averageBuyPrice) * quantity
     */
    @Transactional(readOnly = true)
    public List<PortfolioResponse> getAllHoldings() {
        List<Portfolio> holdings = portfolioRepository.findAll();
        Map<String, BigDecimal> pricesBySymbol = stockRepository.findAll().stream()
                .collect(Collectors.toMap(Stock::getSymbol, Stock::getCurrentPrice, (first, second) -> first));

        List<PortfolioResponse> responseList = new ArrayList<>();
        for (Portfolio holding : holdings) {
            BigDecimal avgBuyPrice = MoneyUtils.scaleAvgPrice(holding.getAverageBuyPrice());
            BigDecimal rawPrice = pricesBySymbol.getOrDefault(holding.getSymbol(), avgBuyPrice);
            BigDecimal currentPrice = MoneyUtils.scaleMoney(rawPrice);
            BigDecimal currentValue = MoneyUtils.multiplyMoney(currentPrice, holding.getQuantity());
            BigDecimal unrealizedProfitLoss = MoneyUtils.computeProfitLoss(currentPrice, avgBuyPrice, holding.getQuantity());

            responseList.add(new PortfolioResponse(
                holding.getSymbol(),
                holding.getQuantity(),
                avgBuyPrice,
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
