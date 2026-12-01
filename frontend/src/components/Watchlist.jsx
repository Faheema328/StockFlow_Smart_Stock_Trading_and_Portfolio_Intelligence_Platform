import React, { useState, useEffect } from 'react';
import { Star, X } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

const WATCHLIST_KEY = 'stockflow_watchlist';
const WATCHLIST_EVENT = 'stockflow-watchlist-updated';

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWatchlist(symbols) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(symbols));
    window.dispatchEvent(new CustomEvent(WATCHLIST_EVENT, { detail: symbols }));
  } catch {}
}

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(loadWatchlist);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === WATCHLIST_KEY) {
        setWatchlist(loadWatchlist());
      }
    };
    const handleCustomSync = (e) => {
      if (Array.isArray(e.detail)) {
        setWatchlist(e.detail);
      }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener(WATCHLIST_EVENT, handleCustomSync);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(WATCHLIST_EVENT, handleCustomSync);
    };
  }, []);

  const toggle = (symbol) => {
    setWatchlist(prev => {
      const next = prev.includes(symbol)
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol];
      saveWatchlist(next);
      return next;
    });
  };

  const isWatched = (symbol) => watchlist.includes(symbol);

  return { watchlist, toggle, isWatched };
}

export function WatchlistPanel({ stocks = [], watchlist = [], onToggle, onSelectStock, onBuy }) {
  const watched = stocks.filter(s => watchlist.includes(s.symbol));

  if (watched.length === 0) {
    return (
      <div style={{
        padding: '32px 24px',
        background: 'rgba(236, 72, 153, 0.04)',
        border: '1px dashed rgba(236, 72, 153, 0.35)',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center'
      }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: 'rgba(236, 72, 153, 0.12)',
          border: '1px solid rgba(236, 72, 153, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px auto',
          boxShadow: '0 0 14px rgba(236, 72, 153, 0.2)'
        }}>
          <Star size={22} color="#EC4899" />
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
          Your Watchlist Is Empty
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto' }}>
          Add companies to your personal watchlist by clicking the star icon (★) on any company card.
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '10px' }}>
      {watched.map(stock => {
        const meta = getStockMetadata(stock.symbol);
        const companyName = getCompanyDisplayName(stock.symbol, stock.companyName);
        return (
          <div
            key={stock.symbol}
            className="sf-navy-row-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              cursor: 'pointer'
            }}
            onClick={() => onSelectStock && onSelectStock(stock)}
          >
            {/* Left: Logo & Company Information */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: 1, marginRight: '10px' }}>
              <div className="tbl-logo-frame">
                <StockLogo symbol={stock.symbol} size={32} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="tbl-company-name" style={{ fontSize: '0.875rem' }} title={companyName}>
                  {companyName}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px', flexWrap: 'wrap' }}>
                  <span className="mono tbl-ticker">{stock.symbol}</span>
                  <span className="tbl-exchange">· {meta.exchange}</span>
                  <span style={{
                    fontSize: '0.625rem',
                    padding: '1px 5px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: meta.region === 'India' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(59, 130, 246, 0.14)',
                    color: meta.region === 'India' ? '#FBBF24' : '#60A5FA',
                    fontWeight: 700
                  }}>
                    {meta.flag} {meta.region === 'Global' ? 'Intl' : meta.region}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Price & Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
              <span className="mono tbl-stock-price" style={{ fontSize: '0.9375rem' }}>
                {formatCurrency(stock.currentPrice)}
              </span>
              <button
                type="button"
                className="btn btn-buy"
                style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700 }}
                onClick={e => {
                  e.stopPropagation();
                  onBuy(stock);
                }}
              >
                Quick Buy
              </button>
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onToggle(stock.symbol);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'rgba(239, 68, 68, 0.7)',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '4px',
                  transition: 'color 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#EF4444'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(239, 68, 68, 0.7)'}
                title="Remove from watchlist"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function WatchlistButton({ symbol, isWatched, onToggle }) {
  return (
    <button
      type="button"
      className={`watchlist-star-btn ${isWatched ? 'is-watched' : ''}`}
      onClick={e => {
        e.stopPropagation();
        onToggle(symbol);
      }}
      title={isWatched ? 'In Watchlist (Click to remove)' : 'Add to Watchlist'}
      aria-label={isWatched ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
    >
      <Star
        size={14}
        fill={isWatched ? '#F59E0B' : 'none'}
        strokeWidth={isWatched ? 2.5 : 2}
      />
    </button>
  );
}