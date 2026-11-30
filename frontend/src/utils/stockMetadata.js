/**
 * Unified metadata for all 60 publicly traded simulated equities
 * (30 Indian market leaders + 30 Global megacaps)
 */

export const STOCK_METADATA = {
  // ═══ 30 INDIAN PUBLIC LEADERS (NSE / BSE) ═══
  RELIANCE: {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Energy & Conglomerate',
    aliases: ['reliance', 'ril', 'jio', 'mukesh ambani']
  },
  TCS: {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['tcs', 'tata consultancy', 'tata it']
  },
  HDFCBANK: {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Banking & Financials',
    aliases: ['hdfc', 'hdfc bank']
  },
  BHARTIARTL: {
    symbol: 'BHARTIARTL',
    name: 'Bharti Airtel Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Telecommunications',
    aliases: ['airtel', 'bharti', 'bharti airtel']
  },
  ICICIBANK: {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Banking & Financials',
    aliases: ['icici', 'icici bank']
  },
  SBIN: {
    symbol: 'SBIN',
    name: 'State Bank of India',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Public Sector Banking',
    aliases: ['sbi', 'sbin', 'state bank']
  },
  INFOSYS: {
    symbol: 'INFOSYS',
    name: 'Infosys Limited',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['infy', 'infosys', 'infosys limited']
  },
  BAJFINANCE: {
    symbol: 'BAJFINANCE',
    name: 'Bajaj Finance Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Non-Banking Financial',
    aliases: ['bajaj finance', 'bajfinance', 'bajaj']
  },
  LT: {
    symbol: 'LT',
    name: 'Larsen & Toubro Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Engineering & Infrastructure',
    aliases: ['l&t', 'larsen', 'toubro', 'larsen and toubro']
  },
  HINDUNILVR: {
    symbol: 'HINDUNILVR',
    name: 'Hindustan Unilever Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Consumer Goods (FMCG)',
    aliases: ['hul', 'unilever', 'hindustan unilever']
  },
  SUNPHARMA: {
    symbol: 'SUNPHARMA',
    name: 'Sun Pharmaceutical Industries',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Pharmaceuticals',
    aliases: ['sun pharma', 'sun pharmaceutical', 'sun']
  },
  ITC: {
    symbol: 'ITC',
    name: 'ITC Limited',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Conglomerate & FMCG',
    aliases: ['itc', 'itc limited']
  },
  KOTAKBANK: {
    symbol: 'KOTAKBANK',
    name: 'Kotak Mahindra Bank',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Banking & Financials',
    aliases: ['kotak', 'kotak bank', 'kotak mahindra']
  },
  AXISBANK: {
    symbol: 'AXISBANK',
    name: 'Axis Bank Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Banking & Financials',
    aliases: ['axis', 'axis bank']
  },
  ADANIENT: {
    symbol: 'ADANIENT',
    name: 'Adani Enterprises Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Conglomerate & Energy',
    aliases: ['adani', 'adani enterprises']
  },
  ADANIPORTS: {
    symbol: 'ADANIPORTS',
    name: 'Adani Ports and SEZ',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Infrastructure & Ports',
    aliases: ['adani ports', 'adani sez', 'port']
  },
  MARUTI: {
    symbol: 'MARUTI',
    name: 'Maruti Suzuki India Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Automobile',
    aliases: ['maruti', 'maruti suzuki', 'suzuki']
  },
  MM: {
    symbol: 'MM',
    name: 'Mahindra & Mahindra Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Automobile & Tractors',
    aliases: ['m&m', 'mahindra', 'mahindra and mahindra', 'mnm']
  },
  TATAMOTORS: {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Automobile & EV',
    aliases: ['tata motors', 'tata motor', 'tata auto', 'jlr']
  },
  TITAN: {
    symbol: 'TITAN',
    name: 'Titan Company Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Consumer Discretionary & Jewelry',
    aliases: ['titan', 'tanishq', 'titan company']
  },
  HCLTECH: {
    symbol: 'HCLTECH',
    name: 'HCL Technologies Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['hcl', 'hcl tech', 'hcl technologies']
  },
  WIPRO: {
    symbol: 'WIPRO',
    name: 'Wipro Limited',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['wipro', 'wipro limited']
  },
  TECHM: {
    symbol: 'TECHM',
    name: 'Tech Mahindra Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Information Technology',
    aliases: ['techm', 'tech mahindra']
  },
  ASIANPAINT: {
    symbol: 'ASIANPAINT',
    name: 'Asian Paints Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Consumer Goods & Paints',
    aliases: ['asian paints', 'asian paint', 'paints']
  },
  NESTLEIND: {
    symbol: 'NESTLEIND',
    name: 'Nestle India Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Food Products',
    aliases: ['nestle', 'nestle india', 'maggi']
  },
  ULTRACEMCO: {
    symbol: 'ULTRACEMCO',
    name: 'UltraTech Cement Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Materials & Cement',
    aliases: ['ultratech', 'ultratech cement', 'aditya birla cement']
  },
  POWERGRID: {
    symbol: 'POWERGRID',
    name: 'Power Grid Corporation',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Utilities & Power Transmission',
    aliases: ['power grid', 'powergrid', 'pgcil']
  },
  NTPC: {
    symbol: 'NTPC',
    name: 'NTPC Limited',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Utilities & Power Generation',
    aliases: ['ntpc', 'national thermal power']
  },
  ONGC: {
    symbol: 'ONGC',
    name: 'Oil & Natural Gas Corporation',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Oil & Gas Exploration',
    aliases: ['ongc', 'oil and natural gas']
  },
  BAJAJFINSV: {
    symbol: 'BAJAJFINSV',
    name: 'Bajaj Finserv Ltd.',
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Financial Services & Insurance',
    aliases: ['bajaj finserv', 'finserv', 'bajaj']
  },

  // ═══ 30 GLOBAL PUBLIC LEADERS (US / INTERNATIONAL) ═══
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Semiconductors & AI Hardware',
    aliases: ['nvidia', 'nvda', 'geforce', 'ai chips']
  },
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Consumer Electronics & Software',
    aliases: ['apple', 'aapl', 'iphone', 'macbook']
  },
  GOOGL: {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Internet & Cloud Services',
    aliases: ['google', 'googl', 'goog', 'alphabet', 'youtube']
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Software, Cloud & Gaming',
    aliases: ['microsoft', 'msft', 'windows', 'azure', 'xbox']
  },
  AMZN: {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'E-Commerce & Cloud Infrastructure',
    aliases: ['amazon', 'amzn', 'aws', 'prime']
  },
  META: {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Social Media & Virtual Reality',
    aliases: ['meta', 'facebook', 'instagram', 'whatsapp']
  },
  TSM: {
    symbol: 'TSM',
    name: 'Taiwan Semiconductor Mfg (TSMC)',
    region: 'Global',
    country: 'Taiwan',
    flag: '🇹🇼',
    category: 'Semiconductor Foundry',
    aliases: ['tsmc', 'tsm', 'taiwan semiconductor']
  },
  AVGO: {
    symbol: 'AVGO',
    name: 'Broadcom Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Semiconductors & Enterprise Software',
    aliases: ['broadcom', 'avgo', 'vmware']
  },
  TSLA: {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Electric Vehicles & Clean Energy',
    aliases: ['tesla', 'tsla', 'elon musk', 'ev']
  },
  BRK: {
    symbol: 'BRK',
    name: 'Berkshire Hathaway Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Investment & Insurance Conglomerate',
    aliases: ['berkshire', 'brk', 'warren buffett', 'berkshire hathaway']
  },
  LLY: {
    symbol: 'LLY',
    name: 'Eli Lilly and Company',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Pharmaceuticals & Biotechnology',
    aliases: ['eli lilly', 'lilly', 'lly']
  },
  JPM: {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Global Investment Banking',
    aliases: ['jpmorgan', 'jpm', 'chase', 'jp morgan']
  },
  WMT: {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Retail & Supermarkets',
    aliases: ['walmart', 'wmt', 'sams club']
  },
  V: {
    symbol: 'V',
    name: 'Visa Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Digital Payments & Fintech',
    aliases: ['visa', 'v card', 'payments']
  },
  MA: {
    symbol: 'MA',
    name: 'Mastercard Incorporated',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Digital Payments & Fintech',
    aliases: ['mastercard', 'ma']
  },
  ASML: {
    symbol: 'ASML',
    name: 'ASML Holding N.V.',
    region: 'Global',
    country: 'Netherlands',
    flag: '🇳🇱',
    category: 'Photolithography Equipment',
    aliases: ['asml', 'euv', 'semiconductor equipment']
  },
  ORCL: {
    symbol: 'ORCL',
    name: 'Oracle Corporation',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Enterprise Database & Cloud',
    aliases: ['oracle', 'orcl', 'database']
  },
  COST: {
    symbol: 'COST',
    name: 'Costco Wholesale Corp.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Membership Wholesale Retail',
    aliases: ['costco', 'cost', 'kirkland']
  },
  HD: {
    symbol: 'HD',
    name: 'The Home Depot Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Home Improvement Retail',
    aliases: ['home depot', 'hd']
  },
  PG: {
    symbol: 'PG',
    name: 'Procter & Gamble Co.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Consumer Goods & Personal Care',
    aliases: ['p&g', 'procter & gamble', 'procter and gamble', 'pg']
  },
  NFLX: {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Streaming & Entertainment',
    aliases: ['netflix', 'nflx', 'streaming']
  },
  JNJ: {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Healthcare & Pharmaceuticals',
    aliases: ['johnson & johnson', 'j&j', 'jnj', 'johnson and johnson']
  },
  BAC: {
    symbol: 'BAC',
    name: 'Bank of America Corp.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Commercial & Consumer Banking',
    aliases: ['bank of america', 'bofa', 'bac']
  },
  KO: {
    symbol: 'KO',
    name: 'The Coca-Cola Company',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Beverages',
    aliases: ['coca cola', 'coke', 'ko']
  },
  PEP: {
    symbol: 'PEP',
    name: 'PepsiCo Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Food & Beverages',
    aliases: ['pepsi', 'pepsico', 'frito lay', 'pep']
  },
  ADBE: {
    symbol: 'ADBE',
    name: 'Adobe Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Creative Software & Digital Media',
    aliases: ['adobe', 'photoshop', 'adbe', 'acrobat']
  },
  CRM: {
    symbol: 'CRM',
    name: 'Salesforce Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Enterprise CRM & Cloud Applications',
    aliases: ['salesforce', 'crm']
  },
  AMD: {
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Semiconductors & Processors',
    aliases: ['amd', 'ryzen', 'radeon']
  },
  CSCO: {
    symbol: 'CSCO',
    name: 'Cisco Systems Inc.',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Networking & Telecommunications',
    aliases: ['cisco', 'csco', 'networking']
  },
  MCD: {
    symbol: 'MCD',
    name: 'McDonald\'s Corporation',
    region: 'Global',
    country: 'United States',
    flag: '🇺🇸',
    category: 'Fast Food & Restaurants',
    aliases: ['mcdonalds', 'mcdonald\'s', 'mcd', 'golden arches']
  }
};

/**
 * Returns metadata for a stock symbol, with safe fallbacks
 */
export function getStockMetadata(symbol) {
  if (!symbol) {
    return {
      symbol: 'UNKNOWN',
      name: 'Simulated Equity',
      region: 'India',
      country: 'India',
      flag: '🇮🇳',
      category: 'Simulated Market Asset',
      aliases: []
    };
  }

  const clean = symbol.toUpperCase().trim();
  if (STOCK_METADATA[clean]) {
    return STOCK_METADATA[clean];
  }

  // Safe fallback for any custom or legacy stock
  return {
    symbol: clean,
    name: clean,
    region: 'India',
    country: 'India',
    flag: '🇮🇳',
    category: 'Simulated Equity',
    aliases: [clean.toLowerCase()]
  };
}
