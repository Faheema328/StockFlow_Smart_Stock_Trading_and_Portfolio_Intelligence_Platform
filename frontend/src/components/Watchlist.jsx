import React, { useState, useEffect } from 'react';
import { Star, X, Plus, Trash2 } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency } from '../utils/formatters';
import { getStockMetadata } from '../utils/stockMetadata';

const WATCHLIST_KEY = 'stockflow_watchlist';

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
  } catch {}
}

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(loadWatchlist);

  useEffect(() => {
    // Sync across browser tabs or windows if necessary
    const handleStorage = (e) => {
      if (e.key === WATCHLIST_KEY) {
        setWatchlist(loadWatchlist());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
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
        background: 'rgba(245, 158, 11, 0.03)',
        border: '1px dashed rgba(245, 158, 11, 0.3)',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center'
      }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          border: '1px solid rgba(245, 158, 11, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px auto'
        }}>
          <Star size={22} color="var(--accent-orange)" />
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
          Your Watchlist Is Empty
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto' }}>
          Add stocks to your personal watchlist by clicking the star icon (★) on any stock card.
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '10px' }}>
      {watched.map(stock => {
        const meta = getStockMetadata(stock.symbol);
        return (
          <div
            key={stock.symbol}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
              transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, border-color 0.22s ease'
            }}
            onClick={() => onSelectStock && onSelectStock(stock)}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.borderColor = 'var(--accent-orange)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.7), 0 0 16px rgba(245, 158, 11, 0.25)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.35)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.5)';
            }}
          >
            {/* Left: Logo & Company Information */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <StockLogo symbol={stock.symbol} size={34} />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="mono" style={{ fontSize: '0.875rem', fontWeight: 900, color: '#ffffff' }}>
                    {stock.symbol}
                  </span>
                  <span style={{
                    fontSize: '0.625rem',
                    padding: '1px 5px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: meta.region === 'India' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    color: meta.region === 'India' ? '#F59E0B' : '#60A5FA',
                    fontWeight: 700
                  }}>
                    {meta.flag} {meta.region}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  marginTop: '1px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '130px'
                }} title={stock.companyName}>
                  {stock.companyName}
                </div>
              </div>
            </div>

            {/* Right: Price & Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="mono" style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--accent-orange)' }}>
                {formatCurrency(stock.currentPrice)}
              </span>
              <button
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
      onClick={e => {
        e.stopPropagation();
        onToggle(symbol);
      }}
      style={{
        background: isWatched ? 'rgba(245, 158, 11, 0.2)' : 'rgba(0, 0, 0, 0.55)',
        border: isWatched ? '1px solid rgba(245, 158, 11, 0.6)' : '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '50%',
        cursor: 'pointer',
        padding: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: isWatched ? '#F59E0B' : '#9CA3AF',
        boxShadow: isWatched ? '0 0 10px rgba(245, 158, 11, 0.35)' : 'none',
        transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)'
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