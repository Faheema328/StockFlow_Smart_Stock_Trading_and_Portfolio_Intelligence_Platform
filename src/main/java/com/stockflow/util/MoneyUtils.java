package com.stockflow.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Shared monetary scale and rounding utilities for StockFlow calculations.
 * Currency values use scale 2 (HALF_UP); weighted-average cost basis uses scale 4 (HALF_UP).
 */
public final class MoneyUtils {

    public static final int MONEY_SCALE = 2;
    public static final int AVG_PRICE_SCALE = 4;
    public static final RoundingMode ROUNDING_MODE = RoundingMode.HALF_UP;
    public static final BigDecimal ZERO_MONEY = BigDecimal.ZERO.setScale(MONEY_SCALE, ROUNDING_MODE);

    private MoneyUtils() {
    }

    public static BigDecimal scaleMoney(BigDecimal value) {
        if (value == null) {
            return ZERO_MONEY;
        }
        return value.setScale(MONEY_SCALE, ROUNDING_MODE);
    }

    public static BigDecimal scaleAvgPrice(BigDecimal value) {
        if (value == null) {
            return BigDecimal.ZERO.setScale(AVG_PRICE_SCALE, ROUNDING_MODE);
        }
        return value.setScale(AVG_PRICE_SCALE, ROUNDING_MODE);
    }

    public static BigDecimal multiplyMoney(BigDecimal unitPrice, int quantity) {
        return scaleMoney(unitPrice.multiply(BigDecimal.valueOf(quantity)));
    }

    public static BigDecimal computeProfitLoss(BigDecimal currentPrice, BigDecimal averageBuyPrice, int quantity) {
        return scaleMoney(currentPrice.subtract(averageBuyPrice).multiply(BigDecimal.valueOf(quantity)));
    }
}
