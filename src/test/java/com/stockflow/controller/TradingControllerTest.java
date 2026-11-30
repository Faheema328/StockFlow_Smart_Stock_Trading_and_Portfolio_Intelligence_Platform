package com.stockflow.controller;

import com.stockflow.model.Stock;
import com.stockflow.model.UserAccount;
import com.stockflow.repository.PortfolioRepository;
import com.stockflow.repository.StockRepository;
import com.stockflow.repository.TradeRepository;
import com.stockflow.repository.UserAccountRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class TradingControllerTest {

    @Autowired
    private MockMvc mockMvc;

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
        tradeRepository.deleteAll();
        portfolioRepository.deleteAll();
        userAccountRepository.deleteAll();
        stockRepository.deleteAll();

        stockRepository.save(new Stock("APPLE", "Apple Inc.", 15000.00));
        stockRepository.save(new Stock("TCS", "Tata Consultancy Services", 3500.00));
        userAccountRepository.save(new UserAccount(50000.00));
    }

    @Test
    @DisplayName("POST /api/trades/buy - Success")
    void testBuyEndpointSuccess() throws Exception {
        String jsonRequest = "{\"symbol\":\"APPLE\", \"quantity\":2}";

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonRequest))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.symbol", is("APPLE")))
                .andExpect(jsonPath("$.type", is("BUY")))
                .andExpect(jsonPath("$.quantity", is(2)))
                .andExpect(jsonPath("$.price", is(15000.0)))
                .andExpect(jsonPath("$.totalAmount", is(30000.0)))
                .andExpect(jsonPath("$.updatedBalance", is(20000.0)));
    }

    @Test
    @DisplayName("POST /api/trades/buy - Insufficient Balance 400 Bad Request")
    void testBuyEndpointInsufficientBalance() throws Exception {
        String jsonRequest = "{\"symbol\":\"APPLE\", \"quantity\":4}"; // 60,000 > 50,000

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonRequest))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("Insufficient balance")));
    }

    @Test
    @DisplayName("POST /api/trades/sell - Success")
    void testSellEndpointSuccess() throws Exception {
        // First buy 2 TCS @ 3500 = 7000
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":2}"))
                .andExpect(status().isOk());

        // Then sell 1 TCS @ 3500 = 3500
        mockMvc.perform(post("/api/trades/sell")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":1}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.symbol", is("TCS")))
                .andExpect(jsonPath("$.type", is("SELL")))
                .andExpect(jsonPath("$.quantity", is(1)))
                .andExpect(jsonPath("$.totalAmount", is(3500.0)))
                .andExpect(jsonPath("$.updatedBalance", is(46500.0)));
    }

    @Test
    @DisplayName("GET /api/portfolio - Returns holdings with calculations")
    void testGetPortfolio() throws Exception {
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":2}"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/portfolio"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].symbol", is("TCS")))
                .andExpect(jsonPath("$[0].quantity", is(2)))
                .andExpect(jsonPath("$[0].currentValue", is(7000.0)));
    }

    @Test
    @DisplayName("GET /api/trades - Returns trade history")
    void testGetTrades() throws Exception {
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":1}"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/trades"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].symbol", is("TCS")))
                .andExpect(jsonPath("$[0].type", is("BUY")));
    }
}
