import React from 'react';
import { TrendingUp } from 'lucide-react';
import { StockLogo } from '../StockLogo';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../../utils/stockMetadata';

export function HoldingPnlBreakdown({ portfolio = [] }) {
  if (!portfolio || portfolio.length === 0) {
    return null;
  }

  return (
    <div className="card pf-panel-blue" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 className="pf-heading-violet-blue" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
            Current Estimated Profit or Loss by Company
          </h3>
          <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '2px' }}>
            Current value compared to the total amount you paid
          </p>
        </div>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '9px',
          backgroundColor: 'rgba(59, 130, 246, 0.18)',
          border: '1px solid rgba(96, 165, 250, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#60A5FA',
          boxShadow: '0 0 14px rgba(59, 130, 246, 0.28)'
        }}>
          <TrendingUp size={17} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {portfolio.map((item) => {
          const pnl = item.unrealizedProfitLoss || 0;
          const costBasis = item.averageBuyPrice * item.quantity;
          const returnPct = costBasis > 0 ? (pnl / costBasis) * 100 : 0;
          const isProfit = pnl > 0;
          const isLoss = pnl < 0;
          const meta = getStockMetadata(item.symbol);
          const companyName = getCompanyDisplayName(item.symbol, item.companyName);

          return (
            <div
              key={item.symbol}
              className="sf-navy-row-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                <div className="tbl-logo-frame">
                  <StockLogo symbol={item.symbol} size={30} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                    <span className="tbl-company-name" style={{ fontSize: '0.875rem' }}>
                      {companyName}
                    </span>
                    <span className="mono tbl-ticker">
                      {item.symbol}
                    </span>
                    <span className="tbl-exchange">· {meta.exchange}</span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', color: '#CBD5E1', marginTop: '3px' }}>
                    <span className="th-col-shares" style={{ fontWeight: 700 }}>{item.quantity} share{item.quantity === 1 ? '' : 's'}</span>
                    {' · '}
                    <span className="th-col-avg-price" style={{ fontWeight: 700 }}>Paid:</span>{' '}
                    <span className="tbl-cost-price">{formatCurrency(costBasis)}</span>
                    {' · '}
                    <span className="th-col-value" style={{ fontWeight: 700 }}>Value:</span>{' '}
                    <span className="tbl-value" style={{ fontSize: '0.75rem' }}>{formatCurrency(item.currentValue)}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
                <span
                  className={`badge ${isProfit ? 'badge-profit' : isLoss ? 'badge-loss' : 'th-badge-neutral'}`}
                  style={{
                    boxShadow: isProfit
                      ? '0 0 12px rgba(34, 197, 94, 0.25)'
                      : isLoss
                      ? '0 0 12px rgba(239, 68, 68, 0.25)'
                      : undefined
                  }}
                >
                  {formatSignedCurrency(pnl)}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: isProfit ? '#4ADE80' : isLoss ? '#F87171' : '#CBD5E1',
                    marginTop: '3px'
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
