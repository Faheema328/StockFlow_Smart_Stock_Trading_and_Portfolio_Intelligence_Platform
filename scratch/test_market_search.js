const STOCK_ALIASES = {
  INFOSYS: ['infy', 'infosys limited', 'infosys tech'],
  MM: ['m&m', 'mahindra and mahindra', 'mahindra & mahindra', 'mnm'],
  LT: ['l&t', 'larsen', 'toubro', 'larsen and toubro', 'larsen & toubro'],
  SBIN: ['sbi', 'state bank', 'state bank of india'],
  HINDUNILVR: ['hul', 'hindustan unilever', 'unilever'],
  BHARTIARTL: ['airtel', 'bharti', 'bharti airtel'],
  TATAMOTORS: ['tata motors', 'tata motor', 'tata'],
  TCS: ['tata consultancy', 'tata', 'tcs'],
  BAJFINANCE: ['bajaj finance', 'bajaj'],
  BAJAJFINSV: ['bajaj finserv', 'bajaj'],
  ADANIENT: ['adani enterprises', 'adani'],
  ADANIPORTS: ['adani ports', 'adani port', 'adani sez', 'adani'],
  TECHM: ['tech mahindra', 'techm', 'mahindra'],
  ULTRACEMCO: ['ultratech', 'ultra tech', 'ultratech cement'],
  POWERGRID: ['power grid', 'powergrid corporation'],
  SUNPHARMA: ['sun pharma', 'sun pharmaceutical'],
  ASIANPAINT: ['asian paints', 'asian paint'],
  NESTLEIND: ['nestle', 'nestle india'],
  MARUTI: ['maruti suzuki', 'maruti'],
  HDFCBANK: ['hdfc', 'hdfc bank'],
  ICICIBANK: ['icici', 'icici bank'],
  AXISBANK: ['axis', 'axis bank'],
  KOTAKBANK: ['kotak', 'kotak mahindra', 'kotak bank'],
  HCLTECH: ['hcl', 'hcl tech', 'hcl technologies'],
  APPLE: ['aapl', 'apple inc', 'apple'],
  GOOGLE: ['googl', 'goog', 'alphabet', 'google llc'],
  MICROSOFT: ['msft', 'microsoft corp'],
  TESLA: ['tsla', 'tesla inc', 'tesla motors']
};

const sampleStocks = [
  { symbol: 'TCS', companyName: 'Tata Consultancy Services' },
  { symbol: 'INFOSYS', companyName: 'Infosys Limited' },
  { symbol: 'RELIANCE', companyName: 'Reliance Industries' },
  { symbol: 'HDFCBANK', companyName: 'HDFC Bank Ltd.' },
  { symbol: 'ICICIBANK', companyName: 'ICICI Bank Ltd.' },
  { symbol: 'SBIN', companyName: 'State Bank of India' },
  { symbol: 'BHARTIARTL', companyName: 'Bharti Airtel Ltd.' },
  { symbol: 'ITC', companyName: 'ITC Limited' },
  { symbol: 'LT', companyName: 'Larsen & Toubro Ltd.' },
  { symbol: 'AXISBANK', companyName: 'Axis Bank Ltd.' },
  { symbol: 'KOTAKBANK', companyName: 'Kotak Mahindra Bank' },
  { symbol: 'HINDUNILVR', companyName: 'Hindustan Unilever Ltd.' },
  { symbol: 'SUNPHARMA', companyName: 'Sun Pharmaceutical Industries' },
  { symbol: 'MARUTI', companyName: 'Maruti Suzuki India Ltd.' },
  { symbol: 'MM', companyName: 'Mahindra & Mahindra Ltd.' },
  { symbol: 'TATAMOTORS', companyName: 'Tata Motors Ltd.' },
  { symbol: 'BAJFINANCE', companyName: 'Bajaj Finance Ltd.' },
  { symbol: 'BAJAJFINSV', companyName: 'Bajaj Finserv Ltd.' },
  { symbol: 'ADANIENT', companyName: 'Adani Enterprises Ltd.' },
  { symbol: 'ADANIPORTS', companyName: 'Adani Ports and SEZ' },
  { symbol: 'WIPRO', companyName: 'Wipro Limited' },
  { symbol: 'HCLTECH', companyName: 'HCL Technologies Ltd.' },
  { symbol: 'TECHM', companyName: 'Tech Mahindra Ltd.' },
  { symbol: 'TITAN', companyName: 'Titan Company Ltd.' },
  { symbol: 'ASIANPAINT', companyName: 'Asian Paints Ltd.' },
  { symbol: 'NESTLEIND', companyName: 'Nestle India Ltd.' },
  { symbol: 'ULTRACEMCO', companyName: 'UltraTech Cement Ltd.' },
  { symbol: 'POWERGRID', companyName: 'Power Grid Corporation' },
  { symbol: 'NTPC', companyName: 'NTPC Limited' },
  { symbol: 'ONGC', companyName: 'Oil & Natural Gas Corporation' }
];

function filterStocks(stocks, searchQuery) {
  const cleanQuery = searchQuery.trim().toLowerCase();
  if (!cleanQuery) return stocks;

  const normalizedQuery = cleanQuery.replace(/[^a-z0-9]/g, '');

  return stocks.filter(stock => {
    const sym = (stock.symbol || '').toLowerCase();
    const name = (stock.companyName || '').toLowerCase();
    const normSym = sym.replace(/[^a-z0-9]/g, '');

    // 1. Exact symbol or symbol prefix match
    if (sym === cleanQuery || normSym === normalizedQuery) return true;
    if (sym.startsWith(cleanQuery) || (normalizedQuery.length >= 2 && normSym.startsWith(normalizedQuery))) return true;
    if (cleanQuery.length >= 3 && sym.includes(cleanQuery)) return true;
    if (normalizedQuery.length >= 3 && normSym.includes(normalizedQuery)) return true;

    // 2. Word prefix match in company name (excluding corporate suffixes)
    const words = name.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => !['ltd', 'limited', 'inc', 'corp', 'co', 'llc'].includes(w));
    if (words.some(w => w.startsWith(cleanQuery) || (cleanQuery.length >= 3 && w.includes(cleanQuery)))) return true;

    // 3. Substring in clean company name (when query is 3+ chars)
    const cleanCompanyName = words.join(' ');
    if (cleanQuery.length >= 3 && cleanCompanyName.includes(cleanQuery)) return true;

    // 4. Check mapped aliases
    const aliases = STOCK_ALIASES[stock.symbol] || [];
    return aliases.some(alias => {
      const aLower = alias.toLowerCase();
      const normAlias = aLower.replace(/[^a-z0-9]/g, '');
      return aLower === cleanQuery || aLower.startsWith(cleanQuery) || normAlias === normalizedQuery || (cleanQuery.length >= 3 && aLower.includes(cleanQuery));
    });
  });
}

const testQueries = [
  'TCS',
  'tcs',
  'Tata',
  'Tat',
  'INFY',
  'Infosys',
  'Inf',
  'Reliance',
  'RELIANCE',
  'Rel',
  'HDFC',
  'SBIN',
  'SBI',
  'State Bank',
  'L&T',
  'LT',
  'Larsen',
  'M&M',
  'MM',
  'Mahindra',
  'Maruti',
  'Mar',
  'Apple',
  'Google',
  'Microsoft',
  'Tesla',
  'XYZ',
  '   ',
  ''
];

console.log('=== REFINED MARKET SEARCH TEST SUITE ===');
testQueries.forEach(q => {
  const res = filterStocks(sampleStocks, q);
  console.log(`Query: "${q.padEnd(12)}" -> Matches (${res.length}): ${res.map(s => s.symbol).join(', ') || 'NONE'}`);
});
