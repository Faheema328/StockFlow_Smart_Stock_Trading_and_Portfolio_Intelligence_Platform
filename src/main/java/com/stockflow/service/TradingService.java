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
import com.stockflow.util.MoneyUtils;
import java.math.BigDecimal;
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

    private String validateAndNormalizeSymbol(TradeRequest request) {
        if (request == null || request.getSymbol() == null || request.getSymbol().trim().isEmpty()) {
            throw new TradingException("Stock symbol must not be empty");
        }
        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new TradingException("Quantity must be greater than 0");
        }
        return request.getSymbol().trim().toUpperCase();
    }

    /**
     * Executes a BUY order for the demo user account.
     * Acquires a pessimistic write lock on UserAccount first to serialize concurrent
     * buys/sells, preventing balance races and concurrent first-time portfolio inserts.
     */
    @Transactional
    public TradeResponse buyStock(TradeRequest request) {
        String symbol = validateAndNormalizeSymbol(request);
        int quantity = request.getQuantity();

        Stock stock = stockRepository.findBySymbol(symbol)
                .orElseThrow(() -> new TradingException("Stock not found with symbol: " + symbol));

        BigDecimal executionPrice = MoneyUtils.scaleMoney(stock.getCurrentPrice());
        BigDecimal totalCost = MoneyUtils.multiplyMoney(executionPrice, quantity);

        UserAccount account = userAccountRepository.findAllForUpdate().stream()
                .findFirst()
                .orElseThrow(() -> new TradingException("User account not found"));

        BigDecimal currentBalance = MoneyUtils.scaleMoney(account.getBalance());
        if (currentBalance.compareTo(totalCost) < 0) {
            throw new TradingException(String.format(
                    "Insufficient balance. Required: Rs. %.2f, Available: Rs. %.2f",
                    totalCost, currentBalance));
        }

        // Deduct balance
        BigDecimal updatedBalance = MoneyUtils.scaleMoney(currentBalance.subtract(totalCost));
        account.setBalance(updatedBalance);
        userAccountRepository.save(account);

        // Update or insert portfolio holding with Weighted Average Buy Price
        Optional<Portfolio> portfolioOpt = portfolioRepository.findBySymbolForUpdate(symbol);
        if (portfolioOpt.isPresent()) {
            Portfolio portfolio = portfolioOpt.get();
            int existingQty = portfolio.getQuantity();
            if (existingQty > Integer.MAX_VALUE - quantity) {
                throw new TradingException("Quantity exceeds maximum supported holding size");
            }

            BigDecimal existingAvgPrice = MoneyUtils.scaleAvgPrice(portfolio.getAverageBuyPrice());
            int newTotalQty = existingQty + quantity;
            BigDecimal existingInvestment = existingAvgPrice.multiply(BigDecimal.valueOf(existingQty));
            BigDecimal totalInvestment = existingInvestment.add(totalCost);
            BigDecimal newAvgPrice = totalInvestment.divide(
                    BigDecimal.valueOf(newTotalQty),
                    MoneyUtils.AVG_PRICE_SCALE,
                    MoneyUtils.ROUNDING_MODE);

            portfolio.setQuantity(newTotalQty);
            portfolio.setAverageBuyPrice(newAvgPrice);
            portfolioRepository.save(portfolio);
        } else {
            Portfolio newHolding = new Portfolio(symbol, quantity, MoneyUtils.scaleAvgPrice(executionPrice));
            portfolioRepository.save(newHolding);
        }

        // Record BUY trade
        Trade trade = new Trade(
                symbol,
                TradeType.BUY,
                quantity,
                executionPrice,
                totalCost,
                MoneyUtils.ZERO_MONEY,
                LocalDateTime.now()
        );
        tradeRepository.save(trade);

        return new TradeResponse(
                symbol,
                TradeType.BUY,
                quantity,
                executionPrice,
                totalCost,
                MoneyUtils.ZERO_MONEY,
                updatedBalance,
                String.format("Successfully purchased %d shares of %s at Rs. %.2f each", quantity, symbol, executionPrice)
        );
    }

    /**
     * Executes a SELL order for the demo user account.
     * Acquires pessimistic write locks on UserAccount and Portfolio to serialize concurrent
     * updates and prevent overselling.
     */
    @Transactional
    public TradeResponse sellStock(TradeRequest request) {
        String symbol = validateAndNormalizeSymbol(request);
        int quantity = request.getQuantity();

        Stock stock = stockRepository.findBySymbol(symbol)
                .orElseThrow(() -> new TradingException("Stock not found with symbol: " + symbol));

        UserAccount account = userAccountRepository.findAllForUpdate().stream()
                .findFirst()
                .orElseThrow(() -> new TradingException("User account not found"));

        Portfolio portfolio = portfolioRepository.findBySymbolForUpdate(symbol)
                .orElseThrow(() -> new TradingException("You do not own any shares of " + symbol));

        if (portfolio.getQuantity() < quantity) {
            throw new TradingException(String.format(
                    "Insufficient shares to sell. Owned: %d, Requested: %d",
                    portfolio.getQuantity(), quantity));
        }

        BigDecimal executionPrice = MoneyUtils.scaleMoney(stock.getCurrentPrice());
        BigDecimal sellAmount = MoneyUtils.multiplyMoney(executionPrice, quantity);
        BigDecimal realizedProfitLoss = MoneyUtils.computeProfitLoss(executionPrice, portfolio.getAverageBuyPrice(), quantity);

        // Credit balance
        BigDecimal updatedBalance = MoneyUtils.scaleMoney(account.getBalance().add(sellAmount));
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
    @Transactional(readOnly = true)
    public List<Trade> getAllTrades() {
        return tradeRepository.findAllByOrderByTimestampDescIdDesc();
    }

    /**
     * Retrieve the demo user account.
     */
    @Transactional(readOnly = true)
    public Optional<UserAccount> getAccount() {
        return userAccountRepository.findAll().stream().findFirst();
    }
}
