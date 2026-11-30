/**
 * StockFlow Centralized API Service
 * Communicates directly with the Java Spring Boot backend REST endpoints.
 * Supports configurable VITE_API_BASE_URL for production deployments while
 * defaulting to '/api' for seamless zero-config local development proxying.
 */

const envApiUrl = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = envApiUrl
  ? (envApiUrl.endsWith('/api') ? envApiUrl : `${envApiUrl.replace(/\/+$/, '')}/api`)
  : '/api';

/**
 * Helper to handle fetch responses and parse error messages from Java backend.
 */
async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData && errorData.message) {
        errorMessage = errorData.message;
      } else if (typeof errorData === 'string') {
        errorMessage = errorData;
      }
    } catch {
      // Non-JSON response fallback
      const text = await response.text();
      if (text) errorMessage = text;
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export const api = {
  /**
   * Fetch all simulated market stocks
   * GET /api/stocks
   */
  async getStocks() {
    const response = await fetch(`${BASE_URL}/stocks`);
    return handleResponse(response);
  },

  /**
   * Fetch current portfolio holdings with live calculations
   * GET /api/portfolio
   */
  async getPortfolio() {
    const response = await fetch(`${BASE_URL}/portfolio`);
    return handleResponse(response);
  },

  /**
   * Fetch all trade execution history
   * GET /api/trades
   */
  async getTrades() {
    const response = await fetch(`${BASE_URL}/trades`);
    return handleResponse(response);
  },

  /**
   * Fetch demo user account balance
   * GET /api/trades/account
   */
  async getAccount() {
    const response = await fetch(`${BASE_URL}/trades/account`);
    return handleResponse(response);
  },

  /**
   * Execute BUY stock trade
   * POST /api/trades/buy
   * @param {string} symbol
   * @param {number} quantity
   */
  async buyStock(symbol, quantity) {
    const response = await fetch(`${BASE_URL}/trades/buy`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        symbol: symbol.trim().toUpperCase(),
        quantity: parseInt(quantity, 10),
      }),
    });
    return handleResponse(response);
  },

  /**
   * Execute SELL stock trade
   * POST /api/trades/sell
   * @param {string} symbol
   * @param {number} quantity
   */
  async sellStock(symbol, quantity) {
    const response = await fetch(`${BASE_URL}/trades/sell`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        symbol: symbol.trim().toUpperCase(),
        quantity: parseInt(quantity, 10),
      }),
    });
    return handleResponse(response);
  },
};
