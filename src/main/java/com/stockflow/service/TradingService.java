package com.stockflow.service;

import com.stockflow.dto.TradeRequest;
import com.stockflow.dto.TradeResponse;
import com.stockflow.exception.TradingException;
import com.stockflow.model.Portfolio;
import com.stockflow.model.Stock;
import com.stockflow.model.Trade;
import com.stockflow.model.TradeType;
import com.stockflow.model.UserAccount;
import com.stockflow.repository.PortfolioRepository;
import com.stockflow.repository.StockRepository;
import com.stockflow.repository.TradeRepository;
import com.stockflow.repository.UserAccountRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TradingService {

    private final StockRepository stockRepository;
    private final PortfolioRepository portfolioRepository;
    private final TradeRepository tradeRepository;
    private final UserAccountRepository userAccountRepository;

    public TradingService(
            StockRepository stockRepository,
            PortfolioRepository portfolioRepository,
            TradeRepository tradeRepository,
            UserAccountRepository userAccountRepository) {
        this.stockRepository = stockRepository;
        this.portfolioRepository = portfolioRepository;
        this.tradeRepository = tradeRepository;
        this.userAccountRepository = userAccountRepository;
    }

    /**
     * Executes a BUY order for the demo user account.
     * Validates stock, quantity, and balance.
     * Updates account balance, calculates weighted average buy price in portfolio,
     * and records a BUY trade history entry.
     */
    @Transactional
    public TradeResponse buyStock(TradeRequest request) {
        if (request == null || request.getSymbol() == null || request.getSymbol().trim().isEmpty()) {
            throw new TradingException("Stock symbol must not be empty");
        }

        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new TradingException("Quantity must be greater than 0");
        }

        String symbol = request.getSymbol().trim().toUpperCase();
        int quantity = request.getQuantity();

        Stock stock = stockRepository.findBySymbol(symbol)
                .orElseThrow(() -> new TradingException("Stock not found with symbol: " + symbol));

        double executionPrice = stock.getCurrentPrice();
        double totalCost = executionPrice * quantity;

        UserAccount account = userAccountRepository.findAll().stream()
                .findFirst()
                .orElseThrow(() -> new TradingException("User account not found"));

        if (account.getBalance() < totalCost) {
            throw new TradingException(String.format(
                    "Insufficient balance. Required: Rs. %.2f, Available: Rs. %.2f",
                    totalCost, account.getBalance()));
        }

        // Deduct balance
        double updatedBalance = account.getBalance() - totalCost;
        account.setBalance(updatedBalance);
        userAccountRepository.save(account);

        // Update or insert portfolio holding with Weighted Average Buy Price
        Optional<Portfolio> portfolioOpt = portfolioRepository.findBySymbol(symbol);
        if (portfolioOpt.isPresent()) {
            Portfolio portfolio = portfolioOpt.get();
            int existingQty = portfolio.getQuantity();
            double existingAvgPrice = portfolio.getAverageBuyPrice();

            int newTotalQty = existingQty + quantity;
            double totalInvestment = (existingQty * existingAvgPrice) + totalCost;
            double newAvgPrice = totalInvestment / newTotalQty;

            portfolio.setQuantity(newTotalQty);
            portfolio.setAverageBuyPrice(newAvgPrice);
            portfolioRepository.save(portfolio);
        } else {
            Portfolio newHolding = new Portfolio(symbol, quantity, executionPrice);
            portfolioRepository.save(newHolding);
        }

        // Record BUY trade
        Trade trade = new Trade(
                symbol,
                TradeType.BUY,
                quantity,
                executionPrice,
                totalCost,
                0.0,
                LocalDateTime.now()
        );
        tradeRepository.save(trade);

        return new TradeResponse(
                symbol,
                TradeType.BUY,
                quantity,
                executionPrice,
                totalCost,
                0.0,
                updatedBalance,
                String.format("Successfully purchased %d shares of %s at Rs. %.2f each", quantity, symbol, executionPrice)
        );
    }

    /**
     * Executes a SELL order for the demo user account.
     * Validates stock, owned holding, and available quantity.
     * Credits proceeds to user account, calculates realized profit/loss,
     * updates or deletes the portfolio holding, and records a SELL trade history entry.
     */
    @Transactional
    public TradeResponse sellStock(TradeRequest request) {
        if (request == null || request.getSymbol() == null || request.getSymbol().trim().isEmpty()) {
            throw new TradingException("Stock symbol must not be empty");
        }

        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new TradingException("Quantity must be greater than 0");
        }

        String symbol = request.getSymbol().trim().toUpperCase();
        int quantity = request.getQuantity();

        Stock stock = stockRepository.findBySymbol(symbol)
                .orElseThrow(() -> new TradingException("Stock not found with symbol: " + symbol));

        Portfolio portfolio = portfolioRepository.findBySymbol(symbol)
                .orElseThrow(() -> new TradingException("You do not own any shares of " + symbol));

        if (portfolio.getQuantity() < quantity) {
            throw new TradingException(String.format(
                    "Insufficient shares to sell. Owned: %d, Requested: %d",
                    portfolio.getQuantity(), quantity));
        }

        double executionPrice = stock.getCurrentPrice();
        double sellAmount = executionPrice * quantity;
        double realizedProfitLoss = (executionPrice - portfolio.getAverageBuyPrice()) * quantity;

        UserAccount account = userAccountRepository.findAll().stream()
                .findFirst()
                .orElseThrow(() -> new TradingException("User account not found"));

        // Credit balance
        double updatedBalance = account.getBalance() + sellAmount;
        account.setBalance(updatedBalance);
        userAccountRepository.save(account);

        // Update or remove portfolio holding
        int remainingQty = portfolio.getQuantity() - quantity;
        if (remainingQty == 0) {
            portfolioRepository.delete(portfolio);
        } else {
            portfolio.setQuantity(remainingQty);
            portfolioRepository.save(portfolio);
        }

        // Record SELL trade
        Trade trade = new Trade(
                symbol,
                TradeType.SELL,
                quantity,
                executionPrice,
                sellAmount,
                realizedProfitLoss,
                LocalDateTime.now()
        );
        tradeRepository.save(trade);

        return new TradeResponse(
                symbol,
                TradeType.SELL,
                quantity,
                executionPrice,
                sellAmount,
                realizedProfitLoss,
                updatedBalance,
                String.format("Successfully sold %d shares of %s at Rs. %.2f each. Realized P/L: Rs. %.2f",
                        quantity, symbol, executionPrice, realizedProfitLoss)
        );
    }

    /**
     * Retrieve all trade transaction history ordered by latest first.
     */
    public List<Trade> getAllTrades() {
        return tradeRepository.findAllByOrderByTimestampDescIdDesc();
    }

    /**
     * Retrieve the demo user account.
     */
    public Optional<UserAccount> getAccount() {
        return userAccountRepository.findAll().stream().findFirst();
    }
}
