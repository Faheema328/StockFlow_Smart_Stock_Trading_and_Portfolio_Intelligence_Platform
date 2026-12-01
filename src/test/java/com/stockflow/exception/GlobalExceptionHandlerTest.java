package com.stockflow.exception;

import com.stockflow.controller.TradingController;
import com.stockflow.dto.TradeRequest;
import com.stockflow.service.TradingService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.any;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class GlobalExceptionHandlerTest {

    @Test
    @DisplayName("Unexpected server error returns 500 with standard schema and hides internal details")
    void testUnexpectedServerExceptionDoesNotLeakInternalDetails() throws Exception {
        TradingService mockService = Mockito.mock(TradingService.class);
        Mockito.when(mockService.buyStock(any(TradeRequest.class)))
                .thenThrow(new IllegalStateException("jdbc:h2:mem:stockflowdb internal SQL failure stacktrace"));

        MockMvc mockMvc = MockMvcBuilders.standaloneSetup(new TradingController(mockService))
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();

        mockMvc.perform(post("/api/trades/buy")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"symbol\":\"TCS\",\"quantity\":1}"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.timestamp").exists())
                .andExpect(jsonPath("$.status", is(500)))
                .andExpect(jsonPath("$.error", is("Internal Server Error")))
                .andExpect(jsonPath("$.message", is("An unexpected server error occurred. Please try again later.")))
                .andExpect(jsonPath("$.message", not(containsString("jdbc"))))
                .andExpect(jsonPath("$.message", not(containsString("SQL"))))
                .andExpect(jsonPath("$.path", is("/api/trades/buy")));
    }
}
