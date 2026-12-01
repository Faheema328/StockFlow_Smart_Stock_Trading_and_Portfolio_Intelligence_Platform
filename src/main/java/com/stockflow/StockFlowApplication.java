package com.stockflow;

import com.stockflow.model.Stock;
import com.stockflow.model.UserAccount;
import com.stockflow.repository.StockRepository;
import com.stockflow.repository.UserAccountRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StockFlowApplication {

    public static void main(String[] args) {
        SpringApplication.run(StockFlowApplication.class, args);
    }

    /**
     * Seeds initial market stocks (30 Major Indian Leaders) and demo user account on startup.
     * Prevents duplicate data on application restart.
     */
    @Bean
    public CommandLineRunner initDatabase(StockRepository stockRepository, UserAccountRepository userAccountRepository) {
        return args -> {
            // Seed 50 verified listed companies (25 Indian + 25 International) if not already present
            if (stockRepository.count() == 0) {
                List<Stock> initialStocks = List.of(
                    // 25 Leading Indian Listed Companies (NSE)
                    new Stock("RELIANCE", "Reliance Industries Limited", new BigDecimal("2450.00")),
                    new Stock("TCS", "Tata Consultancy Services Limited", new BigDecimal("3500.00")),
                    new Stock("HDFCBANK", "HDFC Bank Limited", new BigDecimal("1650.00")),
                    new Stock("BHARTIARTL", "Bharti Airtel Limited", new BigDecimal("1350.00")),
                    new Stock("ICICIBANK", "ICICI Bank Limited", new BigDecimal("1100.00")),
                    new Stock("SBIN", "State Bank of India", new BigDecimal("780.00")),
                    new Stock("INFY", "Infosys Limited", new BigDecimal("1450.00")),
                    new Stock("BAJFINANCE", "Bajaj Finance Limited", new BigDecimal("6900.00")),
                    new Stock("LT", "Larsen & Toubro Limited", new BigDecimal("3550.00")),
                    new Stock("HINDUNILVR", "Hindustan Unilever Limited", new BigDecimal("2400.00")),
                    new Stock("SUNPHARMA", "Sun Pharmaceutical Industries Limited", new BigDecimal("1520.00")),
                    new Stock("ITC", "ITC Limited", new BigDecimal("430.00")),
                    new Stock("KOTAKBANK", "Kotak Mahindra Bank Limited", new BigDecimal("1750.00")),
                    new Stock("AXISBANK", "Axis Bank Limited", new BigDecimal("1180.00")),
                    new Stock("MARUTI", "Maruti Suzuki India Limited", new BigDecimal("12400.00")),
                    new Stock("TITAN", "Titan Company Limited", new BigDecimal("3350.00")),
                    new Stock("HCLTECH", "HCL Technologies Limited", new BigDecimal("1560.00")),
                    new Stock("WIPRO", "Wipro Limited", new BigDecimal("480.00")),
                    new Stock("ASIANPAINT", "Asian Paints Limited", new BigDecimal("2900.00")),
                    new Stock("NESTLEIND", "Nestle India Limited", new BigDecimal("2450.00")),
                    new Stock("ULTRACEMCO", "UltraTech Cement Limited", new BigDecimal("10500.00")),
                    new Stock("NTPC", "NTPC Limited", new BigDecimal("360.00")),
                    new Stock("ONGC", "Oil and Natural Gas Corporation Limited", new BigDecimal("270.00")),
                    new Stock("POWERGRID", "Power Grid Corporation of India Limited", new BigDecimal("310.00")),
                    new Stock("BAJAJFINSV", "Bajaj Finserv Limited", new BigDecimal("1600.00")),

                    // 25 Major International Listed Companies (NASDAQ / NYSE)
                    new Stock("NVDA", "NVIDIA Corporation", new BigDecimal("10400.00")),
                    new Stock("AAPL", "Apple Inc.", new BigDecimal("18700.00")),
                    new Stock("GOOGL", "Alphabet Inc.", new BigDecimal("13700.00")),
                    new Stock("MSFT", "Microsoft Corporation", new BigDecimal("35000.00")),
                    new Stock("AMZN", "Amazon.com, Inc.", new BigDecimal("15400.00")),
                    new Stock("META", "Meta Platforms, Inc.", new BigDecimal("42500.00")),
                    new Stock("TSM", "Taiwan Semiconductor Manufacturing Company Limited", new BigDecimal("14100.00")),
                    new Stock("AVGO", "Broadcom Inc.", new BigDecimal("13300.00")),
                    new Stock("TSLA", "Tesla, Inc.", new BigDecimal("17500.00")),
                    new Stock("LLY", "Eli Lilly and Company", new BigDecimal("73200.00")),
                    new Stock("JPM", "JPMorgan Chase & Co.", new BigDecimal("17900.00")),
                    new Stock("WMT", "Walmart Inc.", new BigDecimal("6250.00")),
                    new Stock("V", "Visa Inc.", new BigDecimal("23300.00")),
                    new Stock("MA", "Mastercard Incorporated", new BigDecimal("39500.00")),
                    new Stock("ASML", "ASML Holding N.V.", new BigDecimal("65000.00")),
                    new Stock("ORCL", "Oracle Corporation", new BigDecimal("11650.00")),
                    new Stock("COST", "Costco Wholesale Corporation", new BigDecimal("72400.00")),
                    new Stock("HD", "The Home Depot, Inc.", new BigDecimal("30000.00")),
                    new Stock("PG", "The Procter & Gamble Company", new BigDecimal("14150.00")),
                    new Stock("NFLX", "Netflix, Inc.", new BigDecimal("56600.00")),
                    new Stock("JNJ", "Johnson & Johnson", new BigDecimal("13300.00")),
                    new Stock("KO", "The Coca-Cola Company", new BigDecimal("5650.00")),
                    new Stock("PEP", "PepsiCo, Inc.", new BigDecimal("14300.00")),
                    new Stock("AMD", "Advanced Micro Devices, Inc.", new BigDecimal("12900.00")),
                    new Stock("MCD", "McDonald's Corporation", new BigDecimal("24550.00"))
                );
                stockRepository.saveAll(initialStocks);
                System.out.println(">>> Initialized " + initialStocks.size() + " market companies in database (25 India + 25 International).");
            }

            // Seed demo user account with initial balance Rs. 50,000.00
            if (userAccountRepository.count() == 0) {
                UserAccount demoAccount = new UserAccount(new BigDecimal("50000.00"));
                userAccountRepository.save(demoAccount);
                System.out.println(">>> Initialized demo user account with balance: Rs. " + demoAccount.getBalance());
            }
        };
    }
}
