import React from 'react';
import { PieChart } from 'lucide-react';
import { StockLogo } from '../StockLogo';
import { formatCurrency } from '../../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../../utils/stockMetadata';

const SEGMENT_COLORS = [
  '#F59E0B', // Amber
  '#A78BFA', // Violet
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
    <div className="card pf-panel-violet" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 className="pf-heading-violet-blue" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
            Investment Breakdown
          </h3>
          <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '2px' }}>
            How your money is divided across the companies you own
          </p>
        </div>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '9px',
          backgroundColor: 'rgba(167, 139, 250, 0.18)',
          border: '1px solid rgba(196, 181, 253, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#C4B5FD',
          boxShadow: '0 0 14px rgba(167, 139, 250, 0.28)'
        }}>
          <PieChart size={17} />
        </div>
      </div>

      {/* Vibrant Segmented Distribution Bar */}
      <div style={{
        height: '12px',
        width: '100%',
        borderRadius: 'var(--radius-full)',
        backgroundColor: 'rgba(255, 255, 255, 0.06)',
        display: 'flex',
        overflow: 'hidden',
        border: '1px solid rgba(167, 139, 250, 0.35)',
        boxShadow: '0 4px 18px rgba(0, 0, 0, 0.65), 0 0 14px rgba(167, 139, 250, 0.18)'
      }}>
        {sortedHoldings.map((item, idx) => {
          const pct = totalValue > 0 ? (item.currentValue / totalValue) * 100 : 0;
          const color = SEGMENT_COLORS[idx % SEGMENT_COLORS.length];
          const companyName = getCompanyDisplayName(item.symbol, companyMap[item.symbol]);
          return (
            <div
              key={item.symbol}
              title={`${companyName} (${item.symbol}): ${pct.toFixed(1)}%`}
              style={{
                width: `${pct}%`,
                background: `linear-gradient(180deg, ${color} 0%, ${color}CC 100%)`,
                boxShadow: `0 0 12px ${color}`,
                borderRight: idx < sortedHoldings.length - 1 ? '1px solid rgba(6, 6, 8, 0.6)' : 'none',
                transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          );
        })}
      </div>

      {/* Allocation List with Framed Logos & Interactive Hover */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sortedHoldings.map((item, idx) => {
          const pct = totalValue > 0 ? (item.currentValue / totalValue) * 100 : 0;
          const companyName = getCompanyDisplayName(item.symbol, companyMap[item.symbol]);
          const meta = getStockMetadata(item.symbol);
          const color = SEGMENT_COLORS[idx % SEGMENT_COLORS.length];

          return (
            <div key={item.symbol} className="pf-alloc-row" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <div style={{
                    padding: '2px',
                    borderRadius: '9px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: `1px solid ${color}66`,
                    boxShadow: `0 2px 8px rgba(0, 0, 0, 0.5), 0 0 8px ${color}25`,
                    display: 'inline-flex',
                    flexShrink: 0
                  }}>
                    <StockLogo symbol={item.symbol} size={26} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tbl-company-name" style={{ fontSize: '0.875rem' }}>
                      {companyName}
                    </div>
                    <div style={{ marginTop: '2px' }}>
                      <span className="mono tbl-ticker">{item.symbol}</span>
                      <span className="tbl-exchange"> · {meta.exchange}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                  <span className="mono tbl-value" style={{ fontSize: '0.84375rem' }}>
                    {formatCurrency(item.currentValue)}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 800,
                      fontSize: '0.8125rem',
                      color: '#ffffff',
                      backgroundColor: `${color}22`,
                      border: `1px solid ${color}66`,
                      borderRadius: 'var(--radius-full)',
                      padding: '2px 9px',
                      minWidth: '58px',
                      textAlign: 'center',
                      boxShadow: `0 0 8px ${color}25`
                    }}
                  >
                    {pct.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Individual Bar Indicator */}
              <div style={{
                height: '5px',
                width: '100%',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${pct}%`,
                  backgroundColor: color,
                  borderRadius: 'var(--radius-full)',
                  boxShadow: `0 0 8px ${color}88`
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
