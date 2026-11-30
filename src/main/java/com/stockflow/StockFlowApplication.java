package com.stockflow;

import com.stockflow.model.Stock;
import com.stockflow.model.UserAccount;
import com.stockflow.repository.StockRepository;
import com.stockflow.repository.UserAccountRepository;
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
            // Seed 30 major Indian market leaders if not already present
            if (stockRepository.count() == 0) {
                List<Stock> initialStocks = List.of(
                    // 30 Major Indian Public Leaders
                    new Stock("RELIANCE", "Reliance Industries", 2450.00),
                    new Stock("TCS", "Tata Consultancy Services", 3500.00),
                    new Stock("HDFCBANK", "HDFC Bank Ltd.", 1650.00),
                    new Stock("BHARTIARTL", "Bharti Airtel Ltd.", 1350.00),
                    new Stock("ICICIBANK", "ICICI Bank Ltd.", 1100.00),
                    new Stock("SBIN", "State Bank of India", 780.00),
                    new Stock("INFOSYS", "Infosys Limited", 1450.00),
                    new Stock("BAJFINANCE", "Bajaj Finance Ltd.", 6900.00),
                    new Stock("LT", "Larsen & Toubro Ltd.", 3550.00),
                    new Stock("HINDUNILVR", "Hindustan Unilever Ltd.", 2400.00),
                    new Stock("SUNPHARMA", "Sun Pharmaceutical Industries", 1520.00),
                    new Stock("ITC", "ITC Limited", 430.00),
                    new Stock("KOTAKBANK", "Kotak Mahindra Bank", 1750.00),
                    new Stock("AXISBANK", "Axis Bank Ltd.", 1180.00),
                    new Stock("ADANIENT", "Adani Enterprises Ltd.", 3100.00),
                    new Stock("ADANIPORTS", "Adani Ports and SEZ", 1320.00),
                    new Stock("MARUTI", "Maruti Suzuki India Ltd.", 12400.00),
                    new Stock("MM", "Mahindra & Mahindra Ltd.", 2800.00),
                    new Stock("TATAMOTORS", "Tata Motors Ltd.", 920.00),
                    new Stock("TITAN", "Titan Company Ltd.", 3350.00),
                    new Stock("HCLTECH", "HCL Technologies Ltd.", 1560.00),
                    new Stock("WIPRO", "Wipro Limited", 480.00),
                    new Stock("TECHM", "Tech Mahindra Ltd.", 1420.00),
                    new Stock("ASIANPAINT", "Asian Paints Ltd.", 2900.00),
                    new Stock("NESTLEIND", "Nestle India Ltd.", 2450.00),
                    new Stock("ULTRACEMCO", "UltraTech Cement Ltd.", 10500.00),
                    new Stock("POWERGRID", "Power Grid Corporation", 310.00),
                    new Stock("NTPC", "NTPC Limited", 360.00),
                    new Stock("ONGC", "Oil & Natural Gas Corporation", 270.00),
                    new Stock("BAJAJFINSV", "Bajaj Finserv Ltd.", 1600.00),

                    // 30 Top Global Public Leaders
                    new Stock("NVDA", "NVIDIA Corporation", 10400.00),
                    new Stock("AAPL", "Apple Inc.", 18700.00),
                    new Stock("GOOGL", "Alphabet Inc.", 13700.00),
                    new Stock("MSFT", "Microsoft Corporation", 35000.00),
                    new Stock("AMZN", "Amazon.com Inc.", 15400.00),
                    new Stock("META", "Meta Platforms Inc.", 42500.00),
                    new Stock("TSM", "Taiwan Semiconductor Mfg (TSMC)", 14100.00),
                    new Stock("AVGO", "Broadcom Inc.", 13300.00),
                    new Stock("TSLA", "Tesla Inc.", 17500.00),
                    new Stock("BRK", "Berkshire Hathaway Inc.", 36600.00),
                    new Stock("LLY", "Eli Lilly and Company", 73200.00),
                    new Stock("JPM", "JPMorgan Chase & Co.", 17900.00),
                    new Stock("WMT", "Walmart Inc.", 6250.00),
                    new Stock("V", "Visa Inc.", 23300.00),
                    new Stock("MA", "Mastercard Incorporated", 39500.00),
                    new Stock("ASML", "ASML Holding N.V.", 65000.00),
                    new Stock("ORCL", "Oracle Corporation", 11650.00),
                    new Stock("COST", "Costco Wholesale Corp.", 72400.00),
                    new Stock("HD", "The Home Depot Inc.", 30000.00),
                    new Stock("PG", "Procter & Gamble Co.", 14150.00),
                    new Stock("NFLX", "Netflix Inc.", 56600.00),
                    new Stock("JNJ", "Johnson & Johnson", 13300.00),
                    new Stock("BAC", "Bank of America Corp.", 3300.00),
                    new Stock("KO", "The Coca-Cola Company", 5650.00),
                    new Stock("PEP", "PepsiCo Inc.", 14300.00),
                    new Stock("ADBE", "Adobe Inc.", 44100.00),
                    new Stock("CRM", "Salesforce Inc.", 21650.00),
                    new Stock("AMD", "Advanced Micro Devices", 12900.00),
                    new Stock("CSCO", "Cisco Systems Inc.", 4300.00),
                    new Stock("MCD", "McDonald's Corporation", 24550.00)
                );
                stockRepository.saveAll(initialStocks);
                System.out.println(">>> Initialized " + initialStocks.size() + " market stocks in database (30 Indian + 30 Global).");
            }

            // Seed demo user account with initial balance Rs. 50,000.00
            if (userAccountRepository.count() == 0) {
                UserAccount demoAccount = new UserAccount(50000.00);
                userAccountRepository.save(demoAccount);
                System.out.println(">>> Initialized demo user account with balance: Rs. " + demoAccount.getBalance());
            }
        };
    }
}
