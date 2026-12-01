import React, { useState, useEffect } from 'react';
import { StockCard } from '../components/StockCard';
import { MarketPulse } from '../components/MarketPulse';
import { WatchlistButton, WatchlistPanel, useWatchlist } from '../components/Watchlist';
import { Search, X, Star } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

const INITIAL_DISPLAY_COUNT = 15;

export function Market({ stocks = [], portfolio = [], trades = [], onBuy, onSell, onSelectStock }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('ALL'); // 'ALL' | 'INDIA' | 'GLOBAL'
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_DISPLAY_COUNT);
  const { watchlist, toggle, isWatched } = useWatchlist();

  // Reset progressive display limit whenever search query or region filter changes
  useEffect(() => {
    setVisibleCount(INITIAL_DISPLAY_COUNT);
  }, [searchQuery, regionFilter]);

  const ownedMap = portfolio.reduce((acc, item) => {
    acc[item.symbol] = item.quantity;
    return acc;
  }, {});

  const cleanQuery = searchQuery.trim().toLowerCase();
  const normalizedQuery = cleanQuery.replace(/[^a-z0-9]/g, '');

  // Filter across the full stock dataset BEFORE slicing for progressive display
  const filteredStocks = stocks.filter(stock => {
    const meta = getStockMetadata(stock.symbol);

    // 1. Region filter
    if (regionFilter === 'INDIA' && meta.region !== 'India') return false;
    if (regionFilter === 'GLOBAL' && meta.region !== 'Global') return false;

    // 2. Search query filter
    if (!cleanQuery) return true;

    const sym = (stock.symbol || '').toLowerCase();
    const name = getCompanyDisplayName(stock.symbol, stock.companyName).toLowerCase();
    const normSym = sym.replace(/[^a-z0-9]/g, '');

    // Exact symbol or symbol prefix match
    if (sym === cleanQuery || normSym === normalizedQuery) return true;
    if (sym.startsWith(cleanQuery) || (normalizedQuery.length >= 2 && normSym.startsWith(normalizedQuery))) return true;
    if (cleanQuery.length >= 2 && sym.includes(cleanQuery)) return true;
    if (normalizedQuery.length >= 2 && normSym.includes(normalizedQuery)) return true;

    // Word prefix or substring match in full company name
    if (name.includes(cleanQuery)) return true;
    const words = name.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => !['ltd', 'limited', 'inc', 'corp', 'corporation', 'company', 'co', 'llc', 'nv', 'plc'].includes(w));
    if (words.some(w => w.startsWith(cleanQuery) || (cleanQuery.length >= 3 && w.includes(cleanQuery)))) return true;

    // Substring in clean company name
    const cleanCompanyName = words.join(' ');
    if (cleanQuery.length >= 3 && cleanCompanyName.includes(cleanQuery)) return true;

    // Check mapped aliases from metadata
    const aliases = meta.aliases || [];
    if (aliases.some(alias => {
      const aLower = alias.toLowerCase();
      const normAlias = aLower.replace(/[^a-z0-9]/g, '');
      return aLower === cleanQuery || aLower.startsWith(cleanQuery) || normAlias === normalizedQuery || (cleanQuery.length >= 3 && aLower.includes(cleanQuery));
    })) return true;

    // Match country or exchange name
    if (meta.country && meta.country.toLowerCase().startsWith(cleanQuery)) return true;
    if (meta.exchange && meta.exchange.toLowerCase() === cleanQuery) return true;

    return false;
  });

  // Slice filtered results dynamically (show first 15 initially, expand to all 50 on click)
  const displayedStocks = filteredStocks.slice(0, visibleCount);
  const hasMore = displayedStocks.length < filteredStocks.length;
  const remainingCount = Math.max(0, filteredStocks.length - displayedStocks.length);
  const canShowLess = filteredStocks.length > INITIAL_DISPLAY_COUNT && !hasMore;

  // Dynamic Market Overview stats from actual stock data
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
  const mostActiveStock = stocks.find(s => s.symbol === mostActiveSym);
  const mostActiveName = mostActiveSym ? getCompanyDisplayName(mostActiveSym, mostActiveStock?.companyName) : null;

  const handleViewMore = () => {
    setVisibleCount(filteredStocks.length);
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_DISPLAY_COUNT);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
            <h1 className="heading-gradient-blue" style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em' }}>
              Explore Companies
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
                ? `SEARCH RESULTS — ${filteredStocks.length} ${filteredStocks.length === 1 ? 'COMPANY' : 'COMPANIES'}`
                : `${totalListed} COMPANIES AVAILABLE`}
            </span>
          </div>
          <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
            Browse {totalListed} demo companies ({indiaCount} Indian, {globalCount} International) and place instant practice trades.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Watchlist Toggle */}
          <button
            id="market-watchlist-toggle-btn"
            type="button"
            onClick={() => setShowWatchlist(!showWatchlist)}
            className="btn btn-secondary"
            style={{
              gap: '6px', fontSize: '0.8125rem',
              borderColor: showWatchlist ? 'rgba(236, 72, 153, 0.5)' : 'rgba(236, 72, 153, 0.28)',
              color: showWatchlist ? '#F472B6' : '#F9A8D4',
              backgroundColor: showWatchlist ? 'rgba(236, 72, 153, 0.14)' : undefined,
              boxShadow: showWatchlist ? '0 0 14px rgba(236, 72, 153, 0.25)' : 'none'
            }}
          >
            <Star size={14} fill={showWatchlist ? '#EC4899' : 'none'} color="#EC4899" />
            Watchlist {watchedCount > 0 && `(${watchedCount})`}
          </button>
        </div>
      </div>

      {/* Simulated Market Pulse */}
      <MarketPulse stocks={stocks} />

      {/* Market Overview Stats — Responsive 4 / 2 / 1 Grid Without Truncation */}
      <div className="market-summary-grid">
        {[
          { label: 'Market Status', value: 'DEMO MODE', sub: 'Fixed practice prices', color: '#22C55E', neon: 'card-neon-green', dot: true },
          { label: 'Available Companies', value: `${totalListed} Companies`, sub: `${indiaCount} Indian · ${globalCount} International`, color: '#60A5FA', neon: 'card-neon-blue' },
          { label: 'Indian Companies', value: `${indiaCount} Listed`, sub: 'Leading Indian Companies', color: '#F59E0B', neon: 'card-neon-amber' },
          { label: 'International Companies', value: `${globalCount} Listed`, sub: 'Leading global companies', color: '#38BDF8', neon: 'card-neon-cyan' },
          { label: 'Your Investments', value: `${ownedCount} ${ownedCount === 1 ? 'Company' : 'Companies'}`, sub: ownedCount > 0 ? 'Owned in portfolio' : 'No shares owned yet', color: '#ffffff', neon: '' },
          { label: 'Watchlist', value: `${watchedCount} Saved`, sub: 'Saved for quick viewing', color: '#EC4899', neon: 'card-neon-pink' },
          ...(highestPriced ? [{ label: 'Highest Price', value: formatCurrency(highestPriced.currentPrice), sub: `${getCompanyDisplayName(highestPriced.symbol, highestPriced.companyName)} (${highestPriced.symbol})`, color: '#ffffff', neon: '' }] : []),
          ...(lowestPriced && lowestPriced.symbol !== highestPriced?.symbol ? [{ label: 'Lowest Price', value: formatCurrency(lowestPriced.currentPrice), sub: `${getCompanyDisplayName(lowestPriced.symbol, lowestPriced.companyName)} (${lowestPriced.symbol})`, color: '#ffffff', neon: '' }] : []),
          ...(mostActiveSym ? [{ label: 'Most Traded', value: mostActiveName, sub: `${mostActiveSym} · ${tradeCountBySymbol[mostActiveSym]} ${tradeCountBySymbol[mostActiveSym] === 1 ? 'trade' : 'trades'}`, color: 'var(--accent-purple)', neon: 'card-neon-purple' }] : []),
        ].map(({ label, value, sub, color, neon, dot }) => (
          <div key={label} className={`card card-interactive market-summary-card ${neon}`}>
            <div style={{
              fontSize: '0.71875rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: 1.35
            }}>
              {label}
            </div>
            <div
              className="mono"
              style={{
                fontSize: '1.0625rem',
                fontWeight: 800,
                color,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                lineHeight: 1.3,
                whiteSpace: 'normal',
                overflowWrap: 'break-word'
              }}
            >
              {dot && <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: color, boxShadow: `0 0 6px ${color}`, flexShrink: 0 }} />}
              <span>{value}</span>
            </div>
            <div style={{
              fontSize: '0.75rem',
              color: '#CBD5E1',
              lineHeight: 1.45,
              whiteSpace: 'normal',
              overflowWrap: 'break-word'
            }}>
              {sub}
            </div>
          </div>
        ))}
      </div>

      {/* Watchlist Panel (when expanded) */}
      {showWatchlist && (
        <div className="card-neon-pink" style={{
          background: 'linear-gradient(180deg, #121319 0%, #0A0B0E 100%)',
          border: '1px solid rgba(236, 72, 153, 0.38)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6), 0 0 16px rgba(236, 72, 153, 0.14)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 className="heading-gradient-pink" style={{ fontSize: '1.0625rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} fill="#EC4899" color="#EC4899" /> Your Watchlist
              </h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>
                Companies you saved for quick viewing and instant demo buying
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowWatchlist(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: '4px' }}
              aria-label="Close watchlist panel"
              title="Close watchlist"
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
            gap: '4px',
            flexWrap: 'wrap'
          }}>
            {[
              { id: 'ALL', label: 'All Companies', count: totalListed },
              { id: 'INDIA', label: '🇮🇳 India', count: indiaCount },
              { id: 'GLOBAL', label: '🌍 International', count: globalCount }
            ].map(tab => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`filter-${tab.id.toLowerCase()}`}
                  type="button"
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
            width: '100%',
            flex: '1 1 260px',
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
                type="button"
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

        {/* Dynamic displayed count indicator */}
        {filteredStocks.length > 0 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            fontSize: '0.78125rem',
            color: 'var(--text-tertiary)'
          }}>
            <span>
              Showing <strong className="mono" style={{ color: '#ffffff' }}>{displayedStocks.length}</strong> of{' '}
              <strong className="mono" style={{ color: '#ffffff' }}>{filteredStocks.length}</strong>{' '}
              {filteredStocks.length === 1 ? 'company' : 'companies'}
              {cleanQuery ? ` matching "${searchQuery.trim()}"` : ''}
            </span>
          </div>
        )}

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
              No Companies Found
            </h3>
            <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
              No companies match "{searchQuery}" under the selected filter. Try searching by full company name or ticker symbol.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                id="clear-search-btn"
                type="button"
                onClick={() => { setSearchQuery(''); setRegionFilter('ALL'); }}
                className="btn btn-primary"
                style={{ padding: '9px 24px', fontSize: '0.8125rem', fontWeight: 700 }}
              >
                Clear Search
              </button>
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {displayedStocks.map(stock => (
                <div key={stock.symbol} className="stock-card-shell">
                  {/* Watchlist star overlay (top right of card — always stays above hovered card) */}
                  <div className="watchlist-star-anchor">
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

            {/* Progressive Display Controls: View More Companies / Show Less */}
            {(hasMore || canShowLess) && (
              <div style={{
                marginTop: '28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '0.78125rem', color: 'var(--text-tertiary)' }}>
                  Displayed <strong className="mono" style={{ color: '#ffffff' }}>{displayedStocks.length}</strong> of{' '}
                  <strong className="mono" style={{ color: '#ffffff' }}>{filteredStocks.length}</strong> companies
                </span>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {hasMore && (
                    <button
                      id="view-more-companies-btn"
                      type="button"
                      className="btn btn-primary"
                      onClick={handleViewMore}
                      style={{ padding: '11px 26px', fontSize: '0.875rem', fontWeight: 700 }}
                    >
                      View {remainingCount} More {remainingCount === 1 ? 'Company' : 'Companies'} ↓
                    </button>
                  )}

                  {canShowLess && (
                    <button
                      id="show-less-companies-btn"
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleShowLess}
                      style={{ padding: '11px 24px', fontSize: '0.875rem', fontWeight: 700 }}
                    >
                      Show Less ↑
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Market;
