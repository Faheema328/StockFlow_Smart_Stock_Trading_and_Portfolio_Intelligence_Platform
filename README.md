# StockFlow — Full-Stack Simulated Stock Trading Platform

StockFlow is a modern, full-stack financial trading simulation application built with **Java Spring Boot 3** and **React + Vite**. It provides a single-user simulated investment environment for executing stock trades, managing a simulated portfolio, tracking cost basis via weighted average calculations, analyzing realized/unrealized profit & loss, and exploring asset allocation analytics.

---

## Key Features

* **Simulated Stock Market**: Explore a curated catalog of simulated equities with fixed demo market prices across sectors.
* **Order Execution Engine**: Execute `BUY` and `SELL` market orders with strict validation (sufficient cash balance check, positive quantity check, and portfolio ownership validation).
* **Dynamic Portfolio Management**: Automated real-time updates for position quantities, total market value, and dynamic weighted-average buy price (`averageBuyPrice`) calculations.
* **Profit & Loss Tracking**:
  * **Unrealized P/L**: Continuously tracked per holding and across the aggregate portfolio against current market valuation.
  * **Realized P/L**: Calculated and recorded for every executed sell order based on the position's average acquisition cost.
* **Trade History & Audit Ledger**: Chronological transaction log recording trade type, quantity, execution price, total consideration, and realized profit/loss.
* **Advanced Performance Analytics**:
  * Comprehensive net worth breakdown (Available Cash + Current Portfolio Value).
  * Segmented portfolio asset allocation visualizer and percentage weight distribution.
  * Asset-level returns breakdown and cumulative buy/sell order volume metrics.
* **Premium Financial Interface**: Minimal, editorial aesthetic with restrained typography, semantic status indicators, zero neon distractions, and fully responsive layout (Desktop, Tablet, Mobile).

---

## Technology Stack

### Backend
* **Language & Runtime**: Java 21 (LTS)
* **Framework**: Spring Boot 3.3.0
* **Data Access**: Spring Data JPA / Hibernate
* **Database**: H2 In-Memory Database (zero external database configuration required for demo)
* **Build Tool**: Apache Maven (`mvnw` wrapper included)
* **API Architecture**: RESTful JSON Services

### Frontend
* **UI Framework**: React 18
* **Build Tool & Bundler**: Vite 5
* **Language**: JavaScript (ES6+)
* **Icons**: Lucide React
* **Styling**: Vanilla CSS Design System with CSS variables and responsive media queries

---

## System Architecture

```
┌────────────────────────────────────────────────────────┐
│                   React Frontend UI                    │
│      (Dashboard, Market, Portfolio, Performance)       │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP JSON / REST
                            ▼
┌────────────────────────────────────────────────────────┐
│               Spring Boot REST Controllers             │
│   (/api/health, /api/stocks, /api/portfolio, /trades)  │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                  Java Trading Services                 │
│         (TradingService, PortfolioService, etc.)       │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│           Spring Data JPA Repositories / H2            │
│         (Stock, Holding, Trade, UserAccount)           │
└────────────────────────────────────────────────────────┘
```

---

## REST API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check and uptime status |
| `GET` | `/api/stocks` | List all available simulated market stocks |
| `GET` | `/api/portfolio` | Retrieve current portfolio holdings with valuation & unrealized P/L |
| `GET` | `/api/trades` | Retrieve full chronological trade execution history |
| `GET` | `/api/trades/account` | Retrieve demo user account available cash balance |
| `POST` | `/api/trades/buy` | Execute a `BUY` order (`{ "symbol": "TCS", "quantity": 5 }`) |
| `POST` | `/api/trades/sell` | Execute a `SELL` order (`{ "symbol": "TCS", "quantity": 2 }`) |

---

## Getting Started & Running Locally

### Prerequisites
* **Java**: JDK 21 or higher installed
* **Node.js**: Node v18+ and npm installed

### 1. Start the Java Spring Boot Backend
From the project root directory:

**Windows**:
```powershell
.\mvnw.cmd spring-boot:run
```

**Linux / macOS**:
```bash
./mvnw spring-boot:run
```
* The backend will start on `http://localhost:8080`.
* Database console is accessible at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:stockflowdb`, User: `sa`, Password: empty).

### 2. Start the React Frontend
From the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```
* The frontend development server will launch on `http://localhost:5173`.
* Vite's proxy automatically routes `/api` requests to the local backend.

---

## Production Build & Deployment Configuration

### Frontend Production Build
```bash
cd frontend
npm run build
```
The optimized production bundle is generated into `frontend/dist/`.

### Environment Configuration
* **Frontend (`frontend/.env.example`)**:
  * `VITE_API_BASE_URL`: Base URL of the backend API for separate deployments (e.g. `https://stockflow-api.example.com`). If omitted, defaults to `/api` (local proxy).
  * `VITE_BACKEND_URL`: Optional local proxy target (default: `http://localhost:8080`).
* **Backend (`.env.example`)**:
  * `PORT`: Server port (defaults to `8080`, automatically binds to cloud runtime environments like Render, Heroku, Railway).

---

## Automated Testing & Verification

The application includes unit and integration tests covering the trading service, mathematical P/L invariants, account balance restrictions, controller endpoints, and health probes:

```bash
# Run backend test suite
.\mvnw.cmd test
```

### Test Summary:
* **Backend Tests Run**: 27
* **Failures**: 0
* **Errors**: 0
* **Skipped**: 0
* **Build Status**: `BUILD SUCCESS`

---

## Demo Disclaimer

> **Important Note**: StockFlow is a simulated demo trading environment designed for educational, testing, and demonstration purposes. All market stock prices, portfolios, and cash balances are fixed or simulated demo values and do not represent real-time market data or actual financial transactions.

---

## Future Scope

* Multi-user authentication & secure session management (JWT / Spring Security).
* Persistent relational database support (e.g., PostgreSQL / MySQL).
* WebSocket integration for simulated real-time price ticks and market event triggers.
* Custom user watchlists and price alerts.
