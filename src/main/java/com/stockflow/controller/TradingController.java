package com.stockflow.controller;

import com.stockflow.dto.TradeRequest;
import com.stockflow.dto.TradeResponse;
import com.stockflow.model.Trade;
import com.stockflow.model.UserAccount;
import com.stockflow.service.TradingService;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/trades")
@CrossOrigin(origins = "*")
public class TradingController {

    private final TradingService tradingService;

    public TradingController(TradingService tradingService) {
        this.tradingService = tradingService;
    }

    /**
     * Endpoint to fetch all executed trade records.
     * GET /api/trades
     */
    @GetMapping
    public ResponseEntity<List<Trade>> getAllTrades() {
        return ResponseEntity.ok(tradingService.getAllTrades());
    }

    /**
     * Endpoint to fetch the demo user account balance.
     * GET /api/trades/account
     */
    @GetMapping("/account")
    public ResponseEntity<UserAccount> getAccount() {
        return tradingService.getAccount()
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    /**
     * Endpoint to execute a BUY order.
     * POST /api/trades/buy
     */
    @PostMapping("/buy")
    public ResponseEntity<TradeResponse> buyStock(@RequestBody TradeRequest request) {
        TradeResponse response = tradingService.buyStock(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    /**
     * Endpoint to execute a SELL order.
     * POST /api/trades/sell
     */
    @PostMapping("/sell")
    public ResponseEntity<TradeResponse> sellStock(@RequestBody TradeRequest request) {
        TradeResponse response = tradingService.sellStock(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
