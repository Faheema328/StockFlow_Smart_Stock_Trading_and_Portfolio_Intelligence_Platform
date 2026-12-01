import React from 'react';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency, formatSignedCurrency, formatDateTime } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

export function TradeHistoryTable({ trades = [], compact = false, noScroll = false }) {
  if (!trades || trades.length === 0) {
    return null;
  }

  return (
    <>
      {/* Desktop & Laptop Unified Table */}
      <div className={`sf-desktop-table sf-table-container ${noScroll ? 'sf-table-container--no-scroll' : ''}`}>
        <table className={`sf-data-table ${compact ? '' : 'sf-data-table--fixed'}`}>
          {!compact && (
            <colgroup>
              <col style={{ width: '16%' }} />
              <col style={{ width: '9%' }} />
              <col style={{ width: '28%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '15%' }} />
            </colgroup>
          )}
          <thead>
            <tr>
              <th className="th-col-date">Date &amp; Time</th>
              <th className="th-col-order">Order</th>
              <th className="th-col-company">Company</th>
              <th className="th-col-shares" style={{ textAlign: 'right' }}>Shares</th>
              <th className="th-col-stock-price" style={{ textAlign: 'right' }}>Price per Share</th>
              <th className="th-col-value" style={{ textAlign: 'right' }}>Total Amount</th>
              <th className="th-col-pnl" style={{ textAlign: 'right' }}>Profit or Loss</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => {
              const isBuy = trade.type === 'BUY';
              const hasPnl = !isBuy && trade.profitLoss !== null && trade.profitLoss !== undefined;
              const pnl = trade.profitLoss || 0;
              const isProfit = pnl > 0;
              const isLoss = pnl < 0;
              const meta = getStockMetadata(trade.symbol);
              const companyName = getCompanyDisplayName(trade.symbol, trade.companyName);

              return (
                <tr key={trade.id}>
                  <td className="tbl-date" style={{ whiteSpace: compact ? 'nowrap' : 'normal' }}>
                    {formatDateTime(trade.timestamp)}
                  </td>
                  <td>
                    <span className={`badge ${isBuy ? 'th-badge-buy-bright' : 'th-badge-sell-bright'}`}>
                      {isBuy ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                      {trade.type}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div className="tbl-logo-frame">
                        <StockLogo symbol={trade.symbol} size={28} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="tbl-company-name">{companyName}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px', flexWrap: 'wrap' }}>
                          <span className="mono tbl-ticker">{trade.symbol}</span>
                          <span className="tbl-exchange">· {meta.exchange}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="mono tbl-qty">{trade.quantity}</span>
                  </td>
                  <td
                    className={`mono ${isBuy ? 'tbl-cost-price' : 'tbl-stock-price'}`}
                    style={{ textAlign: 'right' }}
                  >
                    {formatCurrency(trade.price)}
                  </td>
                  <td className="mono tbl-value" style={{ textAlign: 'right' }}>
                    {formatCurrency(trade.totalAmount)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {hasPnl ? (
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
                    ) : (
                      <span style={{ color: '#94A3B8', fontSize: '0.8125rem' }}>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tablet & Mobile Stacked Trade Cards (<= 860px) */}
      <div className="sf-mobile-cards">
        {trades.map((trade) => {
          const isBuy = trade.type === 'BUY';
          const hasPnl = !isBuy && trade.profitLoss !== null && trade.profitLoss !== undefined;
          const pnl = trade.profitLoss || 0;
          const isProfit = pnl > 0;
          const isLoss = pnl < 0;
          const meta = getStockMetadata(trade.symbol);
          const companyName = getCompanyDisplayName(trade.symbol, trade.companyName);

          return (
            <div key={trade.id} className="sf-mobile-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <div className="tbl-logo-frame">
                    <StockLogo symbol={trade.symbol} size={30} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tbl-company-name" style={{ fontSize: '0.9rem' }}>{companyName}</div>
                    <div style={{ marginTop: '2px' }}>
                      <span className="mono tbl-ticker">{trade.symbol}</span>
                      <span className="tbl-exchange"> · {meta.exchange}</span>
                    </div>
                  </div>
                </div>
                <span className={`badge ${isBuy ? 'th-badge-buy-bright' : 'th-badge-sell-bright'}`} style={{ flexShrink: 0 }}>
                  {isBuy ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                  {trade.type}
                </span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '8px 12px',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(13, 21, 38, 0.72)',
                border: '1px solid rgba(59, 130, 246, 0.22)'
              }}>
                <div>
                  <div className="th-col-shares" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Shares</div>
                  <div className="mono tbl-qty">{trade.quantity}</div>
                </div>
                <div>
                  <div className="th-col-value" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Total Amount</div>
                  <div className="mono tbl-value">{formatCurrency(trade.totalAmount)}</div>
                </div>
                <div>
                  <div className="th-col-stock-price" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Price per Share</div>
                  <div className={`mono ${isBuy ? 'tbl-cost-price' : 'tbl-stock-price'}`} style={{ fontSize: '0.84375rem' }}>
                    {formatCurrency(trade.price)}
                  </div>
                </div>
                <div>
                  <div className="th-col-pnl" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Profit or Loss</div>
                  <div>
                    {hasPnl ? (
                      <span className={`badge ${isProfit ? 'badge-profit' : isLoss ? 'badge-loss' : 'th-badge-neutral'}`}>
                        {formatSignedCurrency(pnl)}
                      </span>
                    ) : (
                      <span style={{ color: '#94A3B8', fontSize: '0.8125rem' }}>—</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="tbl-date" style={{ fontSize: '0.71875rem' }}>
                {formatDateTime(trade.timestamp)}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default TradeHistoryTable;
