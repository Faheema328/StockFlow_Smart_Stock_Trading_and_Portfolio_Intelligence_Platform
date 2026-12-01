package com.stockflow.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class TradeRequest {

    @NotBlank(message = "Stock symbol must not be empty")
    @Size(max = 20, message = "Stock symbol must not exceed 20 characters")
    private String symbol;

    @NotNull(message = "Quantity must be greater than 0")
    @Min(value = 1, message = "Quantity must be greater than 0")
    @Max(value = 1_000_000, message = "Quantity must not exceed 1,000,000 shares per order")
    private Integer quantity;

    public TradeRequest() {
    }

    public TradeRequest(String symbol, Integer quantity) {
        this.symbol = symbol;
        this.quantity = quantity;
    }

    public String getSymbol() {
        return symbol;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
