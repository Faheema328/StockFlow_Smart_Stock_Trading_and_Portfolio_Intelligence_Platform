package com.stockflow.repository;

import com.stockflow.model.Portfolio;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    Optional<Portfolio> findBySymbol(String symbol);
    boolean existsBySymbol(String symbol);
}
