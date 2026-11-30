import React from 'react';
import { Plus, Minus, TrendingUp } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency } from '../utils/formatters';
import { getStockMetadata } from '../utils/stockMetadata';

export function StockCard({ stock, ownedQuantity = 0, onBuy, onSell }) {
  const isOwned = ownedQuantity > 0;
  const holdingValuation = isOwned ? ownedQuantity * stock.currentPrice : 0;
  const meta = getStockMetadata(stock.symbol);

  return (
    <div
      className="card stock-card-3d"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
        height: '100%',
        padding: '18px 20px',
        border: isOwned ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid var(--border-main)',
        boxShadow: isOwned ? '0 4px 16px rgba(0,0,0,0.6), 0 0 12px rgba(245, 158, 11, 0.14)' : 'var(--shadow-sm)',
        position: 'relative'
      }}
    >
      {/* Top Header: Logo + Symbol + Company + Ownership/Region Badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <StockLogo symbol={stock.symbol} size={40} />
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Symbol & Country/Region Badge */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
            <span
              className="mono"
              style={{
                fontSize: '1rem',
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '0.02em'
              }}
            >
              {stock.symbol}
            </span>

            {/* Region / Flag Badge */}
            <span
              style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                color: meta.region === 'India' ? '#F59E0B' : '#60A5FA',
                backgroundColor: meta.region === 'India' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                border: meta.region === 'India' ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: 'var(--radius-full)',
                padding: '2px 7px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                letterSpacing: '0.02em',
                marginRight: '28px' // Leave space for watchlist star button
              }}
              title={`${meta.country} (${meta.region})`}
            >
              <span>{meta.flag}</span>
              <span>{meta.region}</span>
            </span>
          </div>

          {/* Company Name */}
          <h3
            style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              lineHeight: 1.3,
              marginTop: '2px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
            title={stock.companyName}
          >
            {stock.companyName}
          </h3>

          {/* Category Subtext */}
          <div style={{
            fontSize: '0.6875rem',
            color: 'var(--text-tertiary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginTop: '1px'
          }}>
            {meta.category}
          </div>
        </div>
      </div>

      {/* Bottom Area: Price & Action Buttons */}
      <div>
        {/* Simulated Price - Dominant & Clear */}
        <div
          style={{
            marginBottom: '12px',
            padding: '10px 14px',
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.015) 100%)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
              Simulated Price
            </span>
            <TrendingUp size={13} color="var(--accent-orange)" />
          </div>
          <div className="mono" style={{ fontSize: '1.375rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', marginTop: '2px' }}>
            {formatCurrency(stock.currentPrice)}
          </div>
          {/* Ownership Subtext */}
          <div style={{ fontSize: '0.6875rem', color: isOwned ? '#60A5FA' : 'var(--text-tertiary)', marginTop: '3px', fontWeight: isOwned ? 700 : 400 }}>
            {isOwned
              ? `Holding: ${ownedQuantity} shares (${formatCurrency(holdingValuation)})`
              : 'No open position'}
          </div>
        </div>

        {/* Action Buttons: Distinct BUY (Green) and SELL (Red) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <button
            className="btn btn-buy"
            style={{ width: '100%', padding: '9px 12px', fontSize: '0.8125rem' }}
            onClick={(e) => {
              e.stopPropagation();
              onBuy(stock);
            }}
          >
            <Plus size={14} /> Buy
          </button>
          <button
            className="btn btn-sell"
            style={{
              width: '100%',
              padding: '9px 12px',
              fontSize: '0.8125rem',
              opacity: isOwned ? 1 : 0.5,
              cursor: isOwned ? 'pointer' : 'not-allowed'
            }}
            disabled={!isOwned}
            onClick={(e) => {
              e.stopPropagation();
              if (isOwned) {
                onSell(stock);
              }
            }}
            title={!isOwned ? "You don't own this stock yet. Buy shares before placing a sell order." : `Sell shares of ${stock.symbol}`}
          >
            <Minus size={14} /> Sell
          </button>
        </div>
      </div>
    </div>
  );
}

export default StockCard;