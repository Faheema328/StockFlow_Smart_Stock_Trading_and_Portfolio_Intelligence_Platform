import React, { useState } from 'react';
import { StockCard } from '../components/StockCard';
import { MarketPulse } from '../components/MarketPulse';
import { WatchlistButton, WatchlistPanel, useWatchlist } from '../components/Watchlist';
import { Search, X, Star, Globe, MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { STOCK_METADATA, getStockMetadata } from '../utils/stockMetadata';

export function Market({ stocks = [], portfolio = [], trades = [], onBuy, onSell, onSelectStock }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('ALL'); // 'ALL' | 'INDIA' | 'GLOBAL'
  const [showWatchlist, setShowWatchlist] = useState(false);
  const { watchlist, toggle, isWatched } = useWatchlist();

  const ownedMap = portfolio.reduce((acc, item) => {
    acc[item.symbol] = item.quantity;
    return acc;
  }, {});

  const cleanQuery = searchQuery.trim().toLowerCase();
  const normalizedQuery = cleanQuery.replace(/[^a-z0-9]/g, '');

  // Filter stocks by region & search query
  const filteredStocks = stocks.filter(stock => {
    const meta = getStockMetadata(stock.symbol);

    // 1. Region filter
    if (regionFilter === 'INDIA' && meta.region !== 'India') return false;
    if (regionFilter === 'GLOBAL' && meta.region !== 'Global') return false;

    // 2. Search query filter
    if (!cleanQuery) return true;

    const sym = (stock.symbol || '').toLowerCase();
    const name = (stock.companyName || '').toLowerCase();
    const normSym = sym.replace(/[^a-z0-9]/g, '');

    // Exact symbol or symbol prefix match
    if (sym === cleanQuery || normSym === normalizedQuery) return true;
    if (sym.startsWith(cleanQuery) || (normalizedQuery.length >= 2 && normSym.startsWith(normalizedQuery))) return true;
    if (cleanQuery.length >= 2 && sym.includes(cleanQuery)) return true;
    if (normalizedQuery.length >= 2 && normSym.includes(normalizedQuery)) return true;

    // Word prefix match in company name
    const words = name.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => !['ltd', 'limited', 'inc', 'corp', 'co', 'llc'].includes(w));
    if (words.some(w => w.startsWith(cleanQuery) || (cleanQuery.length >= 3 && w.includes(cleanQuery)))) return true;

    // Substring in clean company name
    const cleanCompanyName = words.join(' ');
    if (cleanQuery.length >= 3 && cleanCompanyName.includes(cleanQuery)) return true;

    // Check mapped aliases and category from metadata
    const aliases = meta.aliases || [];
    if (aliases.some(alias => {
      const aLower = alias.toLowerCase();
      const normAlias = aLower.replace(/[^a-z0-9]/g, '');
      return aLower === cleanQuery || aLower.startsWith(cleanQuery) || normAlias === normalizedQuery || (cleanQuery.length >= 3 && aLower.includes(cleanQuery));
    })) return true;

    // Match country name
    if (meta.country && meta.country.toLowerCase().startsWith(cleanQuery)) return true;

    return false;
  });

  // Calculate Market Overview stats from real data
  const totalListed = stocks.length;
  const indiaCount = stocks.filter(s => getStockMetadata(s.symbol).region === 'India').length;
  const globalCount = stocks.filter(s => getStockMetadata(s.symbol).region === 'Global').length;
  const ownedCount = portfolio.length;
  const watchedCount = watchlist.filter(s => stocks.some(st => st.symbol === s)).length;

  const sortedByPrice = [...stocks].sort((a, b) => b.currentPrice - a.currentPrice);
  const highestPriced = sortedByPrice[0];
  const lowestPriced = sortedByPrice[sortedByPrice.length - 1];

  const tradeCountBySymbol = trades.reduce((acc, t) => {
    acc[t.symbol] = (acc[t.symbol] || 0) + 1;
    return acc;
  }, {});
  const mostActiveSym = Object.keys(tradeCountBySymbol).sort((a, b) => tradeCountBySymbol[b] - tradeCountBySymbol[a])[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff' }}>
              Market Catalogue
            </h1>
            <span style={{
              display: 'inline-flex', alignItems: 'center', padding: '4px 10px',
              backgroundColor: cleanQuery ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.08)',
              border: cleanQuery ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: 'var(--radius-full)', fontSize: '0.6875rem', fontWeight: 800,
              color: cleanQuery ? 'var(--accent-orange)' : '#60A5FA',
              letterSpacing: '0.04em'
            }}>
              {cleanQuery
                ? `SEARCH RESULTS — ${filteredStocks.length} ${filteredStocks.length === 1 ? 'MATCH' : 'MATCHES'}`
                : `${totalListed} SIMULATED EQUITIES`}
            </span>
          </div>
          <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
            Simulated universe of 30 Indian and 30 Global publicly traded equities with instant order execution.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Watchlist Toggle */}
          <button
            id="market-watchlist-toggle-btn"
            onClick={() => setShowWatchlist(!showWatchlist)}
            className="btn btn-secondary"
            style={{
              gap: '6px', fontSize: '0.8125rem',
              borderColor: showWatchlist ? 'rgba(245, 158, 11, 0.45)' : undefined,
              color: showWatchlist ? 'var(--accent-orange)' : undefined,
              backgroundColor: showWatchlist ? 'rgba(245, 158, 11, 0.12)' : undefined,
              boxShadow: showWatchlist ? '0 0 12px rgba(245, 158, 11, 0.2)' : 'none'
            }}
          >
            <Star size={14} fill={showWatchlist ? 'var(--accent-orange)' : 'none'} />
            Watchlist {watchedCount > 0 && `(${watchedCount})`}
          </button>
        </div>
      </div>

      {/* Simulated Market Pulse */}
      <MarketPulse stocks={stocks} />

      {/* Market Overview Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px'
      }}>
        {[
          { label: 'Market Status', value: 'SIMULATED', sub: 'Fixed baselines', color: '#22C55E', dot: true },
          { label: 'Simulated Universe', value: `${totalListed} Equities`, sub: `${indiaCount} India · ${globalCount} Global`, color: '#60A5FA' },
          { label: 'Indian Equities', value: `${indiaCount} Listed`, sub: 'Top NSE/BSE leaders', color: '#F59E0B' },
          { label: 'Global Equities', value: `${globalCount} Listed`, sub: 'Global megacaps', color: '#38BDF8' },
          { label: 'Your Holdings', value: `${ownedCount} Positions`, sub: ownedCount > 0 ? 'Active in portfolio' : 'No open positions', color: '#ffffff' },
          { label: 'Watchlist', value: `${watchedCount} Watched`, sub: 'Saved for quick buy', color: 'var(--accent-orange)' },
          ...(highestPriced ? [{ label: 'Highest Price', value: formatCurrency(highestPriced.currentPrice), sub: highestPriced.symbol, color: '#ffffff' }] : []),
          ...(lowestPriced && lowestPriced.symbol !== highestPriced?.symbol ? [{ label: 'Lowest Price', value: formatCurrency(lowestPriced.currentPrice), sub: lowestPriced.symbol, color: '#ffffff' }] : []),
          ...(mostActiveSym ? [{ label: 'Most Traded', value: mostActiveSym, sub: `${tradeCountBySymbol[mostActiveSym]} trades`, color: 'var(--accent-purple)' }] : []),
        ].map(({ label, value, sub, color, dot }) => (
          <div key={label} style={{
            padding: '12px 14px',
            background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
            border: '1px solid var(--border-main)', borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>
              {label}
            </div>
            <div className="mono" style={{ fontSize: '0.9375rem', fontWeight: 800, color, display: 'flex', alignItems: 'center', gap: '6px' }}>
              {dot && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: color, boxShadow: `0 0 6px ${color}` }} />}
              {value}
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Watchlist Panel (when expanded) */}
      {showWatchlist && (
        <div style={{
          background: 'linear-gradient(180deg, #121319 0%, #0A0B0E 100%)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6), 0 0 16px rgba(245, 158, 11, 0.12)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#ffffff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="var(--accent-orange)" color="var(--accent-orange)" /> Your Watchlist
              </h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>
                Tracked stocks saved to your browser for quick access and instant execution
              </p>
            </div>
            <button
              onClick={() => setShowWatchlist(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={16} />
            </button>
          </div>
          <WatchlistPanel
            stocks={stocks}
            watchlist={watchlist}
            onToggle={toggle}
            onSelectStock={onSelectStock}
            onBuy={onBuy}
          />
        </div>
      )}

      {/* ═══ FILTER & SEARCH ROW ═══ */}
      <div>
        <div style={{
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px'
        }}>
          {/* Left: Region Segmented Control */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-md)',
            padding: '4px',
            gap: '4px'
          }}>
            {[
              { id: 'ALL', label: 'All Equities', count: totalListed },
              { id: 'INDIA', label: '🇮🇳 India', count: indiaCount },
              { id: 'GLOBAL', label: '🇺🇸 Global', count: globalCount }
            ].map(tab => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`filter-${tab.id.toLowerCase()}`}
                  onClick={() => setRegionFilter(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8125rem',
                    fontWeight: active ? 800 : 600,
                    cursor: 'pointer',
                    border: active ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid transparent',
                    backgroundColor: active ? 'rgba(245, 158, 11, 0.14)' : 'transparent',
                    color: active ? 'var(--accent-orange)' : 'var(--text-secondary)',
                    boxShadow: active ? '0 0 10px rgba(245, 158, 11, 0.16)' : 'none',
                    transition: 'all 0.16s ease'
                  }}
                >
                  <span>{tab.label}</span>
                  <span style={{
                    fontSize: '0.6875rem',
                    padding: '1px 6px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: active ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                    color: active ? '#ffffff' : 'var(--text-tertiary)'
                  }}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Search Input (Far Right of the same row) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '7px 14px',
            backgroundColor: 'var(--bg-surface)',
            border: cleanQuery ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid var(--border-main)',
            borderRadius: 'var(--radius-sm)',
            minWidth: '260px',
            maxWidth: '340px',
            boxShadow: cleanQuery ? '0 0 12px rgba(245, 158, 11, 0.15)' : 'var(--shadow-xs)',
            transition: 'all 0.18s ease'
          }}>
            <Search size={14} color={cleanQuery ? 'var(--accent-orange)' : 'var(--text-tertiary)'} />
            <input
              id="market-search-input"
              type="text"
              placeholder="Search companies or symbols..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                fontSize: '0.8125rem',
                width: '100%',
                color: '#ffffff',
                backgroundColor: 'transparent'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--text-tertiary)',
                  padding: '2px'
                }}
                title="Clear search"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Stock Catalog Grid with 3D Cards */}
        {filteredStocks.length === 0 ? (
          <div style={{
            padding: '48px 24px',
            textAlign: 'center',
            background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-sm)',
            maxWidth: '560px',
            margin: '20px auto'
          }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '12px',
              backgroundColor: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--accent-orange)', margin: '0 auto 16px auto',
              boxShadow: '0 0 16px rgba(245, 158, 11, 0.18)'
            }}>
              <Search size={22} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
              No Matches Found
            </h3>
            <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
              No companies match "{searchQuery}" under the selected filter. Try another company name or symbol.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                id="clear-search-btn"
                onClick={() => { setSearchQuery(''); setRegionFilter('ALL'); }}
                className="btn btn-primary"
                style={{ padding: '9px 24px', fontSize: '0.8125rem', fontWeight: 700 }}
              >
                Reset Filters &amp; Search
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {filteredStocks.map(stock => (
              <div key={stock.symbol} style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                {/* Watchlist star overlay (top right of card) */}
                <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 2 }}>
                  <WatchlistButton symbol={stock.symbol} isWatched={isWatched(stock.symbol)} onToggle={toggle} />
                </div>
                <div
                  onClick={() => onSelectStock && onSelectStock(stock)}
                  style={{ cursor: onSelectStock ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', flex: 1 }}
                >
                  <StockCard
                    stock={stock}
                    ownedQuantity={ownedMap[stock.symbol] || 0}
                    onBuy={onBuy}
                    onSell={onSell}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Market;