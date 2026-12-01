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
 * Helper to handle fetch responses and parse meaningful error messages from Java backend.
 */
async function handleResponse(response) {
  const rawText = await response.text();
  let data = null;

  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    if (data && typeof data === 'object') {
      if (data.message) {
        errorMessage = data.message;
      } else if (data.error) {
        errorMessage = data.error;
      }
    } else if (typeof data === 'string' && data.trim()) {
      errorMessage = data;
    } else if (rawText && rawText.trim()) {
      errorMessage = rawText.trim();
    }
    throw new Error(errorMessage);
  }

  return data;
}

function buildTradePayload(symbol, quantity) {
  const normalizedSymbol = typeof symbol === 'string' ? symbol.trim().toUpperCase() : symbol;
  let normalizedQuantity = quantity;
  if (typeof quantity === 'string') {
    const trimmed = quantity.trim();
    if (trimmed !== '' && !Number.isNaN(Number(trimmed))) {
      normalizedQuantity = Number(trimmed);
    }
  }
  return {
    symbol: normalizedSymbol,
    quantity: normalizedQuantity,
  };
}

async function postTrade(endpoint, symbol, quantity) {
  const response = await fetch(`${BASE_URL}/trades/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildTradePayload(symbol, quantity)),
  });
  return handleResponse(response);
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
    return postTrade('buy', symbol, quantity);
  },

  /**
   * Execute SELL stock trade
   * POST /api/trades/sell
   * @param {string} symbol
   * @param {number} quantity
   */
  async sellStock(symbol, quantity) {
    return postTrade('sell', symbol, quantity);
  },
};
