package com.stockflow.service;

import com.stockflow.dto.PortfolioResponse;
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
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class TradingServiceTest {

    @Autowired
    private TradingService tradingService;

    @Autowired
    private PortfolioService portfolioService;

    @Autowired
    private StockRepository stockRepository;

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private TradeRepository tradeRepository;

    @Autowired
    private UserAccountRepository userAccountRepository;

    @BeforeEach
    void setUp() {
        // Reset database state before each test for total test isolation
        tradeRepository.deleteAll();
        portfolioRepository.deleteAll();
        userAccountRepository.deleteAll();
        stockRepository.deleteAll();

        // Seed initial market stocks
        stockRepository.save(new Stock("APPLE", "Apple Inc.", 15000.00));
        stockRepository.save(new Stock("GOOGLE", "Google LLC", 12000.00));
        stockRepository.save(new Stock("INFOSYS", "Infosys Ltd.", 1500.00));

        // Seed initial demo account with Rs. 50,000.00
        userAccountRepository.save(new UserAccount(50000.00));
    }

    // ==================== BUY TESTS ====================

    @Test
    @DisplayName("1. Buy valid stock with sufficient balance")
    void testBuyValidStock() {
        TradeResponse response = tradingService.buyStock(new TradeRequest("APPLE", 2));

        assertNotNull(response);
        assertEquals("APPLE", response.getSymbol());
        assertEquals(TradeType.BUY, response.getType());
        assertEquals(2, response.getQuantity());
        assertEquals(15000.00, response.getPrice());
        assertEquals(30000.00, response.getTotalAmount());
        assertEquals(20000.00, response.getUpdatedBalance());

        // Verify balance in DB
        UserAccount account = userAccountRepository.findAll().get(0);
        assertEquals(20000.00, account.getBalance());

        // Verify portfolio in DB
        Optional<Portfolio> portfolioOpt = portfolioRepository.findBySymbol("APPLE");
        assertTrue(portfolioOpt.isPresent());
        assertEquals(2, portfolioOpt.get().getQuantity());
        assertEquals(15000.00, portfolioOpt.get().getAverageBuyPrice());
    }

    @Test
    @DisplayName("2. Buy invalid stock symbol")
    void testBuyInvalidStock() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.buyStock(new TradeRequest("UNKNOWN_STOCK", 1))
        );
        assertTrue(exception.getMessage().contains("Stock not found"));
    }

    @Test
    @DisplayName("3. Buy zero quantity")
    void testBuyZeroQuantity() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.buyStock(new TradeRequest("APPLE", 0))
        );
        assertTrue(exception.getMessage().contains("Quantity must be greater than 0"));
    }

    @Test
    @DisplayName("4. Buy negative quantity")
    void testBuyNegativeQuantity() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.buyStock(new TradeRequest("APPLE", -5))
        );
        assertTrue(exception.getMessage().contains("Quantity must be greater than 0"));
    }

    @Test
    @DisplayName("5. Buy with insufficient balance")
    void testBuyInsufficientBalance() {
        // APPLE is 15000, 4 shares = 60,000 (Account has only 50,000)
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.buyStock(new TradeRequest("APPLE", 4))
        );
        assertTrue(exception.getMessage().contains("Insufficient balance"));

        // Verify balance didn't change
        UserAccount account = userAccountRepository.findAll().get(0);
        assertEquals(50000.00, account.getBalance());

        // Verify portfolio remains empty
        assertEquals(0, portfolioRepository.count());
    }

    @Test
    @DisplayName("6. Buy same stock twice and verify weighted average buy price")
    void testBuyWeightedAverageBuyPrice() {
        // Buy 2 APPLE @ 15,000 (Total = 30,000) -> Balance = 20,000
        tradingService.buyStock(new TradeRequest("APPLE", 2));

        // Simulate stock price change to 16,000
        Stock apple = stockRepository.findBySymbol("APPLE").orElseThrow();
        apple.setCurrentPrice(16000.00);
        stockRepository.save(apple);

        // Give account extra balance for testing
        UserAccount account = userAccountRepository.findAll().get(0);
        account.setBalance(50000.00);
        userAccountRepository.save(account);

        // Buy 2 APPLE @ 16,000 (Total = 32,000)
        // Previous = 2 * 15000 = 30000. New = 2 * 16000 = 32000. Total = 62000 / 4 = 15,500.
        tradingService.buyStock(new TradeRequest("APPLE", 2));

        Portfolio portfolio = portfolioRepository.findBySymbol("APPLE").orElseThrow();
        assertEquals(4, portfolio.getQuantity());
        assertEquals(15500.00, portfolio.getAverageBuyPrice());
    }

    // ==================== SELL TESTS ====================

    @Test
    @DisplayName("7. Sell owned stock successfully")
    void testSellOwnedStock() {
        // Setup: Buy 3 INFOSYS @ 1500 = 4500 (Balance = 45,500)
        tradingService.buyStock(new TradeRequest("INFOSYS", 3));

        // Sell 1 INFOSYS @ 1500 = 1500 (Balance = 47,000)
        TradeResponse response = tradingService.sellStock(new TradeRequest("INFOSYS", 1));

        assertNotNull(response);
        assertEquals("INFOSYS", response.getSymbol());
        assertEquals(TradeType.SELL, response.getType());
        assertEquals(1, response.getQuantity());
        assertEquals(1500.00, response.getPrice());
        assertEquals(1500.00, response.getTotalAmount());
        assertEquals(0.00, response.getProfitLoss());
        assertEquals(47000.00, response.getUpdatedBalance());

        // Remaining in portfolio: 2 shares
        Portfolio portfolio = portfolioRepository.findBySymbol("INFOSYS").orElseThrow();
        assertEquals(2, portfolio.getQuantity());
    }

    @Test
    @DisplayName("8. Sell invalid stock symbol")
    void testSellInvalidStock() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.sellStock(new TradeRequest("UNKNOWN_STOCK", 1))
        );
        assertTrue(exception.getMessage().contains("Stock not found"));
    }

    @Test
    @DisplayName("9. Sell zero quantity")
    void testSellZeroQuantity() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.sellStock(new TradeRequest("APPLE", 0))
        );
        assertTrue(exception.getMessage().contains("Quantity must be greater than 0"));
    }

    @Test
    @DisplayName("10. Sell negative quantity")
    void testSellNegativeQuantity() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.sellStock(new TradeRequest("APPLE", -2))
        );
        assertTrue(exception.getMessage().contains("Quantity must be greater than 0"));
    }

    @Test
    @DisplayName("11. Sell stock that is not owned")
    void testSellNotOwnedStock() {
        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.sellStock(new TradeRequest("APPLE", 1))
        );
        assertTrue(exception.getMessage().contains("do not own"));
    }

    @Test
    @DisplayName("12. Sell more shares than owned")
    void testSellMoreSharesThanOwned() {
        tradingService.buyStock(new TradeRequest("INFOSYS", 2));

        TradingException exception = assertThrows(TradingException.class, () ->
            tradingService.sellStock(new TradeRequest("INFOSYS", 5))
        );
        assertTrue(exception.getMessage().contains("Insufficient shares"));
    }

    @Test
    @DisplayName("13. Verify realized profit on SELL")
    void testSellRealizedProfit() {
        // Buy 2 INFOSYS @ 1500 = 3000
        tradingService.buyStock(new TradeRequest("INFOSYS", 2));

        // Price rises to 2000
        Stock infosys = stockRepository.findBySymbol("INFOSYS").orElseThrow();
        infosys.setCurrentPrice(2000.00);
        stockRepository.save(infosys);

        // Sell 1 share @ 2000. Realized Profit = (2000 - 1500) * 1 = 500
        TradeResponse response = tradingService.sellStock(new TradeRequest("INFOSYS", 1));

        assertEquals(500.00, response.getProfitLoss());
        assertEquals(2000.00, response.getTotalAmount());
    }

    @Test
    @DisplayName("14. Verify realized loss on SELL")
    void testSellRealizedLoss() {
        // Buy 2 INFOSYS @ 1500 = 3000
        tradingService.buyStock(new TradeRequest("INFOSYS", 2));

        // Price drops to 1200
        Stock infosys = stockRepository.findBySymbol("INFOSYS").orElseThrow();
        infosys.setCurrentPrice(1200.00);
        stockRepository.save(infosys);

        // Sell 1 share @ 1200. Realized Loss = (1200 - 1500) * 1 = -300
        TradeResponse response = tradingService.sellStock(new TradeRequest("INFOSYS", 1));

        assertEquals(-300.00, response.getProfitLoss());
        assertEquals(1200.00, response.getTotalAmount());
    }

    @Test
    @DisplayName("15. Verify portfolio removal when all shares are sold")
    void testPortfolioRemovalOnFullSell() {
        // Buy 2 INFOSYS
        tradingService.buyStock(new TradeRequest("INFOSYS", 2));
        assertTrue(portfolioRepository.findBySymbol("INFOSYS").isPresent());

        // Sell all 2 shares
        tradingService.sellStock(new TradeRequest("INFOSYS", 2));

        // Portfolio holding should be completely removed
        assertTrue(portfolioRepository.findBySymbol("INFOSYS").isEmpty());
    }

    // ==================== DATA CONSISTENCY TESTS ====================

    @Test
    @DisplayName("16. Verify balance after BUY")
    void testBalanceAfterBuy() {
        // Starting balance: 50,000. Buy 1 APPLE @ 15,000 -> 35,000
        TradeResponse response = tradingService.buyStock(new TradeRequest("APPLE", 1));
        assertEquals(35000.00, response.getUpdatedBalance());

        UserAccount account = userAccountRepository.findAll().get(0);
        assertEquals(35000.00, account.getBalance());
    }

    @Test
    @DisplayName("17. Verify balance after SELL")
    void testBalanceAfterSell() {
        // Starting balance: 50,000. Buy 1 APPLE @ 15,000 -> 35,000
        tradingService.buyStock(new TradeRequest("APPLE", 1));

        // Sell 1 APPLE @ 15,000 -> 50,000
        TradeResponse response = tradingService.sellStock(new TradeRequest("APPLE", 1));
        assertEquals(50000.00, response.getUpdatedBalance());

        UserAccount account = userAccountRepository.findAll().get(0);
        assertEquals(50000.00, account.getBalance());
    }

    @Test
    @DisplayName("18. Verify portfolio quantity after BUY")
    void testPortfolioQuantityAfterBuy() {
        tradingService.buyStock(new TradeRequest("APPLE", 1));
        tradingService.buyStock(new TradeRequest("APPLE", 2));

        Portfolio portfolio = portfolioRepository.findBySymbol("APPLE").orElseThrow();
        assertEquals(3, portfolio.getQuantity());
    }

    @Test
    @DisplayName("19. Verify portfolio quantity after SELL")
    void testPortfolioQuantityAfterSell() {
        tradingService.buyStock(new TradeRequest("APPLE", 3));
        tradingService.sellStock(new TradeRequest("APPLE", 1));

        Portfolio portfolio = portfolioRepository.findBySymbol("APPLE").orElseThrow();
        assertEquals(2, portfolio.getQuantity());
    }

    @Test
    @DisplayName("20. Verify trade history records")
    void testTradeHistoryRecords() {
        tradingService.buyStock(new TradeRequest("APPLE", 2));
        tradingService.sellStock(new TradeRequest("APPLE", 1));

        List<Trade> trades = tradingService.getAllTrades();
        assertEquals(2, trades.size());

        // Latest trade first
        Trade latest = trades.get(0);
        assertEquals(TradeType.SELL, latest.getType());
        assertEquals("APPLE", latest.getSymbol());
        assertEquals(1, latest.getQuantity());

        Trade first = trades.get(1);
        assertEquals(TradeType.BUY, first.getType());
        assertEquals("APPLE", first.getSymbol());
        assertEquals(2, first.getQuantity());
    }

    @Test
    @DisplayName("21. Verify PortfolioService calculations (currentValue & unrealizedProfitLoss)")
    void testPortfolioServiceCalculations() {
        // Buy 2 INFOSYS @ 1500
        tradingService.buyStock(new TradeRequest("INFOSYS", 2));

        // Price rises to 1800
        Stock infosys = stockRepository.findBySymbol("INFOSYS").orElseThrow();
        infosys.setCurrentPrice(1800.00);
        stockRepository.save(infosys);

        List<PortfolioResponse> holdings = portfolioService.getAllHoldings();
        assertEquals(1, holdings.size());

        PortfolioResponse item = holdings.get(0);
        assertEquals("INFOSYS", item.getSymbol());
        assertEquals(2, item.getQuantity());
        assertEquals(1500.00, item.getAverageBuyPrice());
        assertEquals(1800.00, item.getCurrentPrice());
        assertEquals(3600.00, item.getCurrentValue()); // 1800 * 2
        assertEquals(600.00, item.getUnrealizedProfitLoss()); // (1800 - 1500) * 2
    }
}
