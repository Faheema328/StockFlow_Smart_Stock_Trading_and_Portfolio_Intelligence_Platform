# StockFlow — Simulated Stock Trading & Portfolio Analytics Platform

StockFlow is a full-stack simulated stock trading web application built with **Java 21 + Spring Boot 3.3.0** and **React 18 + Vite + React Router**. It provides a single-user practice environment with demo cash, fixed demo stock prices, transactional order validation, portfolio valuation, and profit/loss analytics.

> **Important Simulation Disclaimer:** StockFlow is a **simulated practice trading platform** — it is **not** a real brokerage, does not connect to live stock exchanges or real-time market data feeds, and involves **zero real financial risk**. All prices (including international NASDAQ/NYSE tickers) are fixed demo values denominated in Indian Rupees (`₹`) for unified portfolio calculations.

---

## Key Features

* **50 Curated Listed Companies**: Browse **25 Indian listed companies (NSE)** and **25 international listed companies (NASDAQ / NYSE)** with region filters, instant search (name, ticker, alias, country, exchange), and progressive loading.
* **URL-Based Multi-View Navigation**: Client-side routing supporting direct URLs, page reloads, and browser Back/Forward history across all views.
* **Watchlist (Browser-Local)**: Save and remove favorite companies in `localStorage` for quick viewing and instant demo buying.
* **Transactional Demo Order Engine**:
  * Whole-number share `BUY` and `SELL` orders (`1` to `1,000,000` shares per order; fractional quantities rejected).
  * Strict Jakarta Bean Validation + Jackson decimal rejection and unified JSON error responses.
  * Server-side pessimistic write locking (`PESSIMISTIC_WRITE`) on `UserAccount` and `Portfolio` to prevent concurrent balance double-spending, overselling, and duplicate first-time holding inserts.
* **Financial Precision (`BigDecimal`)**:
  * Currency amounts (cash balance, stock price, order total, realized & unrealized P/L) rounded at scale `2` (`RoundingMode.HALF_UP`).
  * Weighted-average purchase price (`averageBuyPrice`) computed and persisted at scale `4` (`RoundingMode.HALF_UP`).
* **Portfolio & Performance Analytics**:
  * Current portfolio holdings with cost basis vs. current valuation and unrealized P/L.
  * Completed trade ledger (`BUY` / `SELL` filterable), realized P/L, net worth breakdown, and allocation charts on a responsive dark-themed dashboard (Desktop, Tablet, Mobile).

---

## Technology Stack

### Backend
* **Language & Runtime**: Java 21 (LTS)
* **Framework**: Spring Boot 3.3.0 (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`)
* **Database**: H2 In-Memory Database
* **Build Tool**: Apache Maven (`mvnw` / `mvnw.cmd` wrapper included)

### Frontend
* **UI & Routing**: React 18, React Router (`react-router-dom`)
* **Build Tool**: Vite 6
* **Icons & Styling**: `lucide-react` and custom CSS design system (`frontend/src/index.css`)

---

## Frontend Routes

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | Landing Page | Platform overview, demo balance & capabilities summary |
| `/dashboard` | Dashboard | Key metrics, featured companies, active holdings & recent activity |
| `/market` | Market | Simulated trend pulse, 50-company catalog, search, region filters & watchlist |
| `/stocks/:symbol` | Stock Detail | Company details, demo trend chart, holding position & ticker trade history |
| `/portfolio` | Portfolio | Portfolio summary metrics and holdings table with Buy/Sell actions |
| `/performance` | Performance | Account value, allocation bar, P/L breakdown, activity summary & recent trades |
| `/trades` | Trade History | Order summary metrics, ALL/BUY/SELL filters & chronological trade table |

---

## REST API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status and timestamp |
| `GET` | `/api/stocks` | List all 50 seeded demo companies |
| `GET` | `/api/portfolio` | Current holdings with calculated `currentValue` and `unrealizedProfitLoss` |
| `GET` | `/api/trades` | Chronological trade history ordered latest-first |
| `GET` | `/api/trades/account` | Current demo cash balance (`UserAccount`) |
| `POST` | `/api/trades/buy` | Execute a `BUY` order (`{ "symbol": "TCS", "quantity": 5 }`) |
| `POST` | `/api/trades/sell` | Execute a `SELL` order (`{ "symbol": "TCS", "quantity": 2 }`) |

All error responses (`400`, `404`, `405`, `415`, `500`) return a consistent JSON structure:

```json
{
  "timestamp": "2026-12-01T05:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Quantity must be a whole number; fractional quantities are not supported.",
  "path": "/api/trades/buy"
}
```

---

## Database Behaviour & Persistence Note

* StockFlow uses an **in-memory H2 database** (`jdbc:h2:mem:stockflowdb`).
* Portfolio holdings, demo cash balance, and executed trades persist across browser refreshes while the backend process stays running, **but all database state resets to the initial 50 companies and ₹50,000.00 demo balance whenever the backend restarts**.
* The H2 web console (`/h2-console`) is **disabled by default** (`spring.h2.console.enabled=false`). For local debugging only, activate the `dev` profile (`--spring.profiles.active=dev`), which loads `src/main/resources/application-dev.properties`.

---

## Environment Variables & CORS Configuration

CORS is configured centrally in `CorsConfig.java` for `/api/**` (wildcard `*` origins are stripped and rejected).

* **Backend (`.env.example`)**:
  * `PORT`: Server port (default: `8080`).
  * `CORS_ALLOWED_ORIGINS`: Comma-separated list of allowed frontend origins (default: `http://localhost:5173`). Set this to your deployed frontend origin in production (e.g., `https://stockflow.vercel.app`).
  * `SPRING_PROFILES_ACTIVE`: Optional profile (`dev` enables `/h2-console` locally; omit or use `prod` in public deployments).
* **Frontend (`frontend/.env.example`)**:
  * `VITE_API_BASE_URL`: Full backend base URL for separate-origin production deployments (leave blank locally to use the Vite `/api` proxy).
  * `VITE_BACKEND_URL`: Local proxy target for `vite` dev server (default: `http://localhost:8080`).

---

## Getting Started & Running Locally

### Prerequisites
* **Java**: JDK 21+
* **Node.js**: Node v18+ (v20 recommended) and `npm`

### 1. Start the Spring Boot Backend
From the project root:

**Windows (PowerShell):**
```powershell
.\mvnw.cmd spring-boot:run
```

**Linux / macOS:**
```bash
./mvnw spring-boot:run
```
Backend listens on `http://localhost:8080`.

### 2. Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend listens on `http://localhost:5173` and proxies `/api` requests to the backend.

### 3. Production Builds & Docker
* **Frontend production bundle** (`frontend/dist/`, includes SPA rewrite configs in `frontend/vercel.json` and `frontend/netlify.toml`):
  ```bash
  cd frontend
  npm run build
  ```
* **Backend Docker image** (`Dockerfile` multi-stage build using `maven:3.9.6-eclipse-temurin-21-alpine` and `eclipse-temurin:21-jre-alpine`, configured with `.dockerignore`):
  ```bash
  docker build -t stockflow-backend .
  docker run -p 8080:8080 -e CORS_ALLOWED_ORIGINS=https://your-frontend.example stockflow-backend
  ```
  *(Note: `Dockerfile` builds only the backend JAR; deploy `frontend/dist/` separately on static hosting or behind a reverse proxy.)*

---

## Automated Testing

Run the backend unit, validation, concurrency, and MockMvc integration test suite from the project root:

```powershell
.\mvnw.cmd test
```

* **Backend Test Suite**: 38 tests across `HealthControllerTest` (1), `TradingControllerTest` (11), `GlobalExceptionHandlerTest` (1), and `TradingServiceTest` (25) — all passing (`0` failures, `0` errors, `0` skipped).
* *(Frontend automated unit tests are not currently configured; frontend builds are verified via `npm run build` and end-to-end headless browser checks.)*

---

## Known Prototype Limitations

* Single shared demo user account (`UserAccount`) without user authentication or multi-user isolation.
* In-memory H2 storage resets on backend restart.
* Watchlist selections are stored in browser `localStorage` only.
* Fixed demo prices in INR (`₹`) without live market quote integration.
