import React from 'react';
import { PieChart } from 'lucide-react';
import { StockLogo } from '../StockLogo';
import { formatCurrency, formatPercent } from '../../utils/formatters';

const SEGMENT_COLORS = [
  '#F59E0B', // Amber / Orange
  '#A78BFA', // Purple
  '#22C55E', // Green
  '#3B82F6', // Blue
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#F97316', // Orange
  '#10B981'  // Emerald
];

export function PortfolioAllocation({ portfolio = [], stocks = [] }) {
  const totalValue = portfolio.reduce((acc, item) => acc + (item.currentValue || 0), 0);

  const companyMap = stocks.reduce((acc, s) => {
    acc[s.symbol] = s.companyName;
    return acc;
  }, {});

  if (!portfolio || portfolio.length === 0 || totalValue === 0) {
    return null;
  }

  const sortedHoldings = [...portfolio].sort((a, b) => (b.currentValue || 0) - (a.currentValue || 0));

  return (
    <div className="card card-neon-purple" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>
            Asset Allocation
          </h3>
          <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Portfolio weight distribution across active holdings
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
          <PieChart size={16} />
        </div>
      </div>

      {/* Segmented Distribution Bar */}
      <div style={{
        height: '10px',
        width: '100%',
        borderRadius: 'var(--radius-full)',
        backgroundColor: 'rgba(255, 255, 255, 0.04)',
        display: 'flex',
        overflow: 'hidden',
        border: '1px solid var(--border-main)',
        boxShadow: '0 0 16px rgba(0, 0, 0, 0.5)'
      }}>
        {sortedHoldings.map((item, idx) => {
          const pct = totalValue > 0 ? (item.currentValue / totalValue) * 100 : 0;
          const color = SEGMENT_COLORS[idx % SEGMENT_COLORS.length];
          return (
            <div
              key={item.symbol}
              title={`${item.symbol}: ${pct.toFixed(1)}%`}
              style={{
                width: `${pct}%`,
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}88`,
                transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          );
        })}
      </div>

      {/* Allocation List with StockLogos */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {sortedHoldings.map((item, idx) => {
          const pct = totalValue > 0 ? (item.currentValue / totalValue) * 100 : 0;
          const companyName = companyMap[item.symbol] || item.symbol;
          const color = SEGMENT_COLORS[idx % SEGMENT_COLORS.length];

          return (
            <div key={item.symbol} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <StockLogo symbol={item.symbol} size={24} />
                  <div>
                    <span className="mono" style={{ fontWeight: 800, fontSize: '0.875rem', color: '#ffffff' }}>
                      {item.symbol}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginLeft: '6px' }}>
                      {companyName}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  <span className="mono" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {formatCurrency(item.currentValue)}
                  </span>
                  <span className="mono" style={{ fontWeight: 800, fontSize: '0.875rem', color: '#ffffff', width: '56px', textAlign: 'right' }}>
                    {pct.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Individual Bar Indicator */}
              <div style={{
                height: '4px',
                width: '100%',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${pct}%`,
                  backgroundColor: color,
                  borderRadius: 'var(--radius-full)',
                  boxShadow: `0 0 6px ${color}66`
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default PortfolioAllocation;