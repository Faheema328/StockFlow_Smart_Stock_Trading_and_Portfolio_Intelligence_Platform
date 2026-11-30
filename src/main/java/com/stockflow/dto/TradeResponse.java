package com.stockflow.dto;

import com.stockflow.model.TradeType;

public class TradeResponse {

    private String symbol;
    private TradeType type;
    private Integer quantity;
    private Double price;
    private Double totalAmount;
    private Double profitLoss;
    private Double updatedBalance;
    private String message;

    public TradeResponse() {
    }

    public TradeResponse(String symbol, TradeType type, Integer quantity, Double price, Double totalAmount, Double profitLoss, Double updatedBalance, String message) {
        this.symbol = symbol;
        this.type = type;
        this.quantity = quantity;
        this.price = price;
        this.totalAmount = totalAmount;
        this.profitLoss = profitLoss;
        this.updatedBalance = updatedBalance;
        this.message = message;
    }

    public String getSymbol() {
        return symbol;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public TradeType getType() {
        return type;
    }

    public void setType(TradeType type) {
        this.type = type;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Double getProfitLoss() {
        return profitLoss;
    }

    public void setProfitLoss(Double profitLoss) {
        this.profitLoss = profitLoss;
    }

    public Double getUpdatedBalance() {
        return updatedBalance;
    }

    public void setUpdatedBalance(Double updatedBalance) {
        this.updatedBalance = updatedBalance;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
