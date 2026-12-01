/**
 * Unified verified metadata for StockFlow's 50 listed companies
 * (25 Indian listed companies on NSE + 25 International listed companies on NASDAQ/NYSE)
 */

export const STOCK_METADATA = {
  // ═══ 25 INDIAN LISTED COMPANIES (NSE) ═══
  RELIANCE: {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Energy & Retail',
    aliases: ['reliance', 'ril', 'jio', 'mukesh ambani']
  },
  TCS: {
    symbol: 'TCS',
    name: 'Tata Consultancy Services Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['tcs', 'tata consultancy', 'tata it']
  },
  HDFCBANK: {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['hdfc', 'hdfc bank']
  },
  BHARTIARTL: {
    symbol: 'BHARTIARTL',
    name: 'Bharti Airtel Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Telecommunications',
    aliases: ['airtel', 'bharti', 'bharti airtel']
  },
  ICICIBANK: {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['icici', 'icici bank']
  },
  SBIN: {
    symbol: 'SBIN',
    name: 'State Bank of India',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['sbi', 'sbin', 'state bank', 'state bank of india']
  },
  INFY: {
    symbol: 'INFY',
    name: 'Infosys Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['infy', 'infosys', 'infosys limited']
  },
  BAJFINANCE: {
    symbol: 'BAJFINANCE',
    name: 'Bajaj Finance Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['bajaj', 'bajaj finance']
  },
  LT: {
    symbol: 'LT',
    name: 'Larsen & Toubro Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Engineering & Infrastructure',
    aliases: ['l&t', 'larsen', 'toubro', 'larsen and toubro']
  },
  HINDUNILVR: {
    symbol: 'HINDUNILVR',
    name: 'Hindustan Unilever Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Consumer Goods',
    aliases: ['hul', 'unilever', 'hindustan unilever', 'fmcg']
  },
  SUNPHARMA: {
    symbol: 'SUNPHARMA',
    name: 'Sun Pharmaceutical Industries Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Healthcare & Pharma',
    aliases: ['sun pharma', 'sun pharmaceutical', 'pharma']
  },
  ITC: {
    symbol: 'ITC',
    name: 'ITC Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Consumer Goods',
    aliases: ['itc', 'itc limited', 'aashirvaad', 'sunfeast']
  },
  KOTAKBANK: {
    symbol: 'KOTAKBANK',
    name: 'Kotak Mahindra Bank Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['kotak', 'kotak bank', 'kotak mahindra']
  },
  AXISBANK: {
    symbol: 'AXISBANK',
    name: 'Axis Bank Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['axis', 'axis bank']
  },
  MARUTI: {
    symbol: 'MARUTI',
    name: 'Maruti Suzuki India Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Automobiles',
    aliases: ['maruti', 'suzuki', 'maruti suzuki', 'auto']
  },
  TITAN: {
    symbol: 'TITAN',
    name: 'Titan Company Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Retail & Consumer Goods',
    aliases: ['titan', 'tanishq', 'fastrack']
  },
  HCLTECH: {
    symbol: 'HCLTECH',
    name: 'HCL Technologies Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['hcl', 'hcltech', 'hcl technologies']
  },
  WIPRO: {
    symbol: 'WIPRO',
    name: 'Wipro Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['wipro', 'azim premji']
  },
  ASIANPAINT: {
    symbol: 'ASIANPAINT',
    name: 'Asian Paints Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Home & Materials',
    aliases: ['asian paints', 'paints']
  },
  NESTLEIND: {
    symbol: 'NESTLEIND',
    name: 'Nestle India Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Food & Consumer Goods',
    aliases: ['nestle', 'nestle india', 'maggi', 'nescafe']
  },
  ULTRACEMCO: {
    symbol: 'ULTRACEMCO',
    name: 'UltraTech Cement Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Construction & Materials',
    aliases: ['ultratech', 'cement', 'aditya birla']
  },
  NTPC: {
    symbol: 'NTPC',
    name: 'NTPC Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Power & Energy',
    aliases: ['ntpc', 'power', 'thermal power']
  },
  ONGC: {
    symbol: 'ONGC',
    name: 'Oil and Natural Gas Corporation Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Oil & Gas Energy',
    aliases: ['ongc', 'oil and natural gas', 'petroleum']
  },
  POWERGRID: {
    symbol: 'POWERGRID',
    name: 'Power Grid Corporation of India Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Power & Utilities',
    aliases: ['powergrid', 'power grid', 'electricity']
  },
  BAJAJFINSV: {
    symbol: 'BAJAJFINSV',
    name: 'Bajaj Finserv Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Banking & Finance',
    aliases: ['bajaj finserv', 'insurance', 'finserv']
  },

  // ═══ 25 INTERNATIONAL LISTED COMPANIES (NASDAQ / NYSE) ═══
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Semiconductors & AI',
    aliases: ['nvidia', 'nvda', 'gpu', 'ai chips']
  },
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Consumer Technology',
    aliases: ['apple', 'aapl', 'iphone', 'mac']
  },
  GOOGL: {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Internet & AI Services',
    aliases: ['google', 'alphabet', 'googl', 'youtube', 'gemini']
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Software & Cloud',
    aliases: ['microsoft', 'msft', 'windows', 'azure']
  },
  AMZN: {
    symbol: 'AMZN',
    name: 'Amazon.com, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'E-Commerce & Cloud',
    aliases: ['amazon', 'amzn', 'aws']
  },
  META: {
    symbol: 'META',
    name: 'Meta Platforms, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Social Media & Technology',
    aliases: ['meta', 'facebook', 'instagram', 'whatsapp']
  },
  TSM: {
    symbol: 'TSM',
    name: 'Taiwan Semiconductor Manufacturing Company Limited',
    region: 'Global',
    country: 'Taiwan',
    exchange: 'NYSE',
    flag: '🇹🇼',
    category: 'Semiconductors',
    aliases: ['tsmc', 'tsm', 'taiwan semiconductor', 'foundry']
  },
  AVGO: {
    symbol: 'AVGO',
    name: 'Broadcom Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Semiconductors & Software',
    aliases: ['broadcom', 'avgo']
  },
  TSLA: {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Electric Vehicles & Energy',
    aliases: ['tesla', 'tsla', 'ev', 'elon musk']
  },
  LLY: {
    symbol: 'LLY',
    name: 'Eli Lilly and Company',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Healthcare & Pharma',
    aliases: ['lilly', 'eli lilly', 'pharma']
  },
  JPM: {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Banking & Finance',
    aliases: ['jpmorgan', 'jp morgan', 'chase', 'jpm']
  },
  WMT: {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Retail & Superstores',
    aliases: ['walmart', 'wmt', 'retail']
  },
  V: {
    symbol: 'V',
    name: 'Visa Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Digital Payments',
    aliases: ['visa', 'payments', 'credit card']
  },
  MA: {
    symbol: 'MA',
    name: 'Mastercard Incorporated',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Digital Payments',
    aliases: ['mastercard', 'payments', 'ma']
  },
  ASML: {
    symbol: 'ASML',
    name: 'ASML Holding N.V.',
    region: 'Global',
    country: 'Netherlands',
    exchange: 'NASDAQ',
    flag: '🇳🇱',
    category: 'Semiconductor Equipment',
    aliases: ['asml', 'lithography', 'dutch tech']
  },
  ORCL: {
    symbol: 'ORCL',
    name: 'Oracle Corporation',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Enterprise Software & Cloud',
    aliases: ['oracle', 'orcl', 'database', 'java']
  },
  COST: {
    symbol: 'COST',
    name: 'Costco Wholesale Corporation',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Retail & Wholesale',
    aliases: ['costco', 'cost', 'kirkland']
  },
  HD: {
    symbol: 'HD',
    name: 'The Home Depot, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Home Improvement Retail',
    aliases: ['home depot', 'hd']
  },
  PG: {
    symbol: 'PG',
    name: 'The Procter & Gamble Company',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Consumer Goods',
    aliases: ['procter & gamble', 'p&g', 'pg', 'tide', 'pampers']
  },
  NFLX: {
    symbol: 'NFLX',
    name: 'Netflix, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Entertainment & Streaming',
    aliases: ['netflix', 'nflx', 'streaming']
  },
  JNJ: {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Healthcare & Pharma',
    aliases: ['johnson', 'j&j', 'jnj', 'johnson & johnson']
  },
  KO: {
    symbol: 'KO',
    name: 'The Coca-Cola Company',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Food & Beverages',
    aliases: ['coca cola', 'coca-cola', 'coke', 'ko']
  },
  PEP: {
    symbol: 'PEP',
    name: 'PepsiCo, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Food & Beverages',
    aliases: ['pepsi', 'pepsico', 'frito-lay', 'pep']
  },
  AMD: {
    symbol: 'AMD',
    name: 'Advanced Micro Devices, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Semiconductors',
    aliases: ['amd', 'advanced micro devices', 'ryzen', 'radeon']
  },
  MCD: {
    symbol: 'MCD',
    name: "McDonald's Corporation",
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Restaurants & Food',
    aliases: ['mcdonalds', "mcdonald's", 'mcd', 'fast food']
  }
};

// Fallback lookup for legacy or historical symbols so saved records remain readable
const LEGACY_STOCK_METADATA = {
  INFOSYS: { ...STOCK_METADATA.INFY, symbol: 'INFOSYS' },
  APPLE: { ...STOCK_METADATA.AAPL, symbol: 'APPLE' },
  GOOGLE: { ...STOCK_METADATA.GOOGL, symbol: 'GOOGLE' },
  ADANIENT: {
    symbol: 'ADANIENT',
    name: 'Adani Enterprises Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Infrastructure & Commodities',
    aliases: ['adani']
  },
  ADANIPORTS: {
    symbol: 'ADANIPORTS',
    name: 'Adani Ports and Special Economic Zone Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Ports & Logistics',
    aliases: ['adani ports']
  },
  MM: {
    symbol: 'M&M',
    name: 'Mahindra & Mahindra Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Automobiles',
    aliases: ['mahindra']
  },
  TATAMOTORS: {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Automobiles',
    aliases: ['tata motors']
  },
  TECHM: {
    symbol: 'TECHM',
    name: 'Tech Mahindra Limited',
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['tech mahindra']
  },
  BRK: {
    symbol: 'BRK.B',
    name: 'Berkshire Hathaway Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Diversified Financials',
    aliases: ['berkshire']
  },
  BAC: {
    symbol: 'BAC',
    name: 'Bank of America Corporation',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Banking & Finance',
    aliases: ['bank of america']
  },
  ADBE: {
    symbol: 'ADBE',
    name: 'Adobe Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Software & Cloud',
    aliases: ['adobe']
  },
  CRM: {
    symbol: 'CRM',
    name: 'Salesforce, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NYSE',
    flag: '🇺🇸',
    category: 'Software & Cloud',
    aliases: ['salesforce']
  },
  CSCO: {
    symbol: 'CSCO',
    name: 'Cisco Systems, Inc.',
    region: 'Global',
    country: 'United States',
    exchange: 'NASDAQ',
    flag: '🇺🇸',
    category: 'Networking Technology',
    aliases: ['cisco']
  }
};

/**
 * Returns metadata for a company ticker symbol, with safe fallbacks
 */
export function getStockMetadata(symbol) {
  if (!symbol) {
    return {
      symbol: 'UNKNOWN',
      name: 'Listed Company',
      region: 'India',
      country: 'India',
      exchange: 'NSE',
      flag: '🇮🇳',
      category: 'Listed Company',
      aliases: []
    };
  }

  const clean = symbol.toUpperCase().trim();
  if (STOCK_METADATA[clean]) {
    return STOCK_METADATA[clean];
  }
  if (LEGACY_STOCK_METADATA[clean]) {
    return LEGACY_STOCK_METADATA[clean];
  }

  return {
    symbol: clean,
    name: clean,
    region: 'India',
    country: 'India',
    exchange: 'NSE',
    flag: '🇮🇳',
    category: 'Listed Company',
    aliases: [clean.toLowerCase()]
  };
}

/**
 * Resolves a human-friendly full company name from optional backend stock record or metadata.
 */
export function getCompanyDisplayName(symbol, backendCompanyName) {
  const clean = (symbol || '').toUpperCase().trim();
  const meta = getStockMetadata(clean);
  if (meta?.name && meta.name !== clean) {
    return meta.name;
  }
  if (backendCompanyName && backendCompanyName.trim()) {
    return backendCompanyName.trim();
  }
  return clean || 'Unknown Company';
}
