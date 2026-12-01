package com.stockflow.controller;

import com.stockflow.model.Stock;
import com.stockflow.model.UserAccount;
import com.stockflow.repository.PortfolioRepository;
import com.stockflow.repository.StockRepository;
import com.stockflow.repository.TradeRepository;
import com.stockflow.repository.UserAccountRepository;
import java.math.BigDecimal;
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

        stockRepository.save(new Stock("APPLE", "Apple Inc.", new BigDecimal("15000.00")));
        stockRepository.save(new Stock("TCS", "Tata Consultancy Services", new BigDecimal("3500.00")));
        userAccountRepository.save(new UserAccount(new BigDecimal("50000.00")));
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

    // ==================== VALIDATION & ERROR RESPONSE TESTS ====================

    @Test
    @DisplayName("POST /api/trades/buy - Rejects fractional JSON quantity 1.5")
    void testBuyRejectsFractionalQuantity() throws Exception {
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":1.5}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.timestamp").exists())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.error", is("Bad Request")))
                .andExpect(jsonPath("$.message", containsString("whole number")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));
    }

    @Test
    @DisplayName("POST /api/trades/sell - Rejects fractional JSON quantity 1.5")
    void testSellRejectsFractionalQuantity() throws Exception {
        mockMvc.perform(post("/api/trades/sell")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":1.5}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.error", is("Bad Request")))
                .andExpect(jsonPath("$.message", containsString("whole number")))
                .andExpect(jsonPath("$.path", is("/api/trades/sell")));
    }

    @Test
    @DisplayName("POST /api/trades/buy - Rejects missing quantity, null symbol, blank symbol")
    void testBuyRejectsMissingOrBlankFields() throws Exception {
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", containsString("Quantity")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":null, \"quantity\":1}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", containsString("Stock symbol")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"   \", \"quantity\":1}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", containsString("Stock symbol")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));
    }

    @Test
    @DisplayName("POST /api/trades/buy - Rejects zero, negative, and excessive quantities")
    void testBuyRejectsZeroNegativeAndExcessiveQuantities() throws Exception {
        for (String payload : new String[]{
                "{\"symbol\":\"TCS\", \"quantity\":0}",
                "{\"symbol\":\"TCS\", \"quantity\":-3}",
                "{\"symbol\":\"TCS\", \"quantity\":1000001}"
        }) {
            mockMvc.perform(post("/api/trades/buy")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(payload))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.timestamp").exists())
                    .andExpect(jsonPath("$.status", is(400)))
                    .andExpect(jsonPath("$.error", is("Bad Request")))
                    .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                    .andExpect(jsonPath("$.path", is("/api/trades/buy")));
        }
    }

    @Test
    @DisplayName("POST /api/trades/buy - Rejects missing body, malformed JSON, and invalid field type")
    void testBuyRejectsMalformedAndInvalidTypePayloads() throws Exception {
        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", is("Request body is required.")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{bad json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":\"abc\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status", is(400)))
                .andExpect(jsonPath("$.message", containsString("whole number")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));
    }

    @Test
    @DisplayName("Unsupported trade actions, HTTP methods, and media types return consistent error structure")
    void testUnsupportedActionsMethodsAndMediaTypes() throws Exception {
        mockMvc.perform(post("/api/trades/short")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\", \"quantity\":1}"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.timestamp").exists())
                .andExpect(jsonPath("$.status", is(404)))
                .andExpect(jsonPath("$.error", is("Not Found")))
                .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                .andExpect(jsonPath("$.path", is("/api/trades/short")));

        mockMvc.perform(get("/api/trades/buy"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.status", is(405)))
                .andExpect(jsonPath("$.error", is("Method Not Allowed")))
                .andExpect(jsonPath("$.message", containsString("GET")))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.TEXT_PLAIN)
                .content("symbol=TCS&quantity=1"))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.status", is(415)))
                .andExpect(jsonPath("$.error", is("Unsupported Media Type")))
                .andExpect(jsonPath("$.message", not(emptyOrNullString())))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));
    }
}
