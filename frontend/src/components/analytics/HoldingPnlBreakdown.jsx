import React from 'react';
import { TrendingUp } from 'lucide-react';
import { StockLogo } from '../StockLogo';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../../utils/formatters';

export function HoldingPnlBreakdown({ portfolio = [] }) {
  if (!portfolio || portfolio.length === 0) {
    return null;
  }

  return (
    <div className="card card-neon-purple" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>
            Unrealized P/L by Asset
          </h3>
          <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Open position returns compared against cost basis
          </p>
        </div>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: 'rgba(167, 139, 250, 0.12)',
          border: '1px solid rgba(167, 139, 250, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--accent-purple)',
          boxShadow: '0 0 10px rgba(167, 139, 250, 0.2)'
        }}>
          <TrendingUp size={16} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {portfolio.map((item) => {
          const pnl = item.unrealizedProfitLoss || 0;
          const costBasis = item.averageBuyPrice * item.quantity;
          const returnPct = costBasis > 0 ? (pnl / costBasis) * 100 : 0;
          const isProfit = pnl > 0;
          const isLoss = pnl < 0;

          return (
            <div
              key={item.symbol}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-main)',
                borderRadius: 'var(--radius-sm)',
                transition: 'border-color 0.14s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <StockLogo symbol={item.symbol} size={30} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 800,
                        fontSize: '0.875rem',
                        color: '#ffffff'
                      }}
                    >
                      {item.symbol}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {item.quantity} share{item.quantity === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                    Cost: {formatCurrency(costBasis)} • Value: {formatCurrency(item.currentValue)}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span className={`badge ${isProfit ? 'badge-profit' : isLoss ? 'badge-loss' : 'badge-neutral'}`}>
                  {formatSignedCurrency(pnl)}
                </span>
                <span
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    color: isProfit ? 'var(--profit-text)' : isLoss ? 'var(--loss-text)' : 'var(--text-tertiary)',
                    marginTop: '2px'
                  }}
                >
                  {formatPercent(returnPct)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default HoldingPnlBreakdown;