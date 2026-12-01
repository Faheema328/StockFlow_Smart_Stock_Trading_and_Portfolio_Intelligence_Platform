import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

export function PortfolioTable({ holdings = [], onBuy, onSell, onSelectStock }) {
  if (!holdings || holdings.length === 0) {
    return null;
  }

  return (
    <>
      {/* Desktop & Laptop Unified Table */}
      <div className="sf-desktop-table sf-table-container">
        <table className="sf-data-table sf-data-table--fixed">
          <colgroup>
            <col style={{ width: '25.5%' }} />
            <col style={{ width: '9%' }} />
            <col style={{ width: '12.5%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '14%' }} />
            <col style={{ width: '15%' }} />
          </colgroup>
          <thead>
            <tr>
              <th className="th-col-company">Company</th>
              <th className="th-col-shares" style={{ textAlign: 'right' }}>Shares Owned</th>
              <th className="th-col-avg-price" style={{ textAlign: 'right' }}>Avg. Purchase Price</th>
              <th className="th-col-stock-price" style={{ textAlign: 'right' }}>Demo Stock Price</th>
              <th className="th-col-value" style={{ textAlign: 'right' }}>Current Value</th>
              <th className="th-col-pnl" style={{ textAlign: 'right' }}>Estimated Profit / Loss</th>
              <th className="th-col-trade" style={{ textAlign: 'center' }}>Trade</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((item) => {
              const pnl = item.unrealizedProfitLoss || 0;
              const isProfitable = pnl > 0;
              const isLoss = pnl < 0;
              const investedAmount = item.averageBuyPrice * item.quantity;
              const pnlPercentage = investedAmount > 0 ? (pnl / investedAmount) * 100 : 0;
              const meta = getStockMetadata(item.symbol);
              const companyName = getCompanyDisplayName(item.symbol, item.companyName);

              return (
                <tr
                  key={item.symbol}
                  onClick={() => onSelectStock && onSelectStock({ symbol: item.symbol, companyName, currentPrice: item.currentPrice })}
                  style={{ cursor: onSelectStock ? 'pointer' : 'default' }}
                >
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div className="tbl-logo-frame">
                        <StockLogo symbol={item.symbol} size={28} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="tbl-company-name">{companyName}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px', flexWrap: 'wrap' }}>
                          <span className="mono tbl-ticker">{item.symbol}</span>
                          <span className="tbl-exchange">· {meta.exchange}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="mono tbl-qty">{item.quantity}</span>
                  </td>
                  <td className="mono tbl-cost-price" style={{ textAlign: 'right' }}>
                    {formatCurrency(item.averageBuyPrice)}
                  </td>
                  <td className="mono tbl-stock-price" style={{ textAlign: 'right' }}>
                    {formatCurrency(item.currentPrice)}
                  </td>
                  <td className="mono tbl-value" style={{ textAlign: 'right' }}>
                    {formatCurrency(item.currentValue)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <span
                        className={`badge ${isProfitable ? 'badge-profit' : isLoss ? 'badge-loss' : 'th-badge-neutral'}`}
                        style={{
                          padding: '2px 8px',
                          fontSize: '0.71875rem',
                          boxShadow: isProfitable
                            ? '0 0 10px rgba(34, 197, 94, 0.22)'
                            : isLoss
                            ? '0 0 10px rgba(239, 68, 68, 0.22)'
                            : undefined
                        }}
                      >
                        {formatSignedCurrency(pnl)}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.6875rem',
                          color: isProfitable ? '#4ADE80' : isLoss ? '#F87171' : '#CBD5E1',
                          marginTop: '2px',
                          fontWeight: 800
                        }}
                      >
                        {formatPercent(pnlPercentage)}
                      </span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-buy"
                        style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onBuy({ symbol: item.symbol, companyName, currentPrice: item.currentPrice });
                        }}
                        title={`Buy more shares of ${companyName}`}
                      >
                        <Plus size={12} /> Buy
                      </button>
                      <button
                        type="button"
                        className="btn btn-sell"
                        style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSell({ symbol: item.symbol, companyName, currentPrice: item.currentPrice, quantity: item.quantity });
                        }}
                        title={`Sell shares of ${companyName}`}
                      >
                        <Minus size={12} /> Sell
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tablet & Mobile Stacked Holding Cards (<= 860px) */}
      <div className="sf-mobile-cards">
        {holdings.map((item) => {
          const pnl = item.unrealizedProfitLoss || 0;
          const isProfitable = pnl > 0;
          const isLoss = pnl < 0;
          const investedAmount = item.averageBuyPrice * item.quantity;
          const pnlPercentage = investedAmount > 0 ? (pnl / investedAmount) * 100 : 0;
          const meta = getStockMetadata(item.symbol);
          const companyName = getCompanyDisplayName(item.symbol, item.companyName);

          return (
            <div
              key={item.symbol}
              className="sf-mobile-card"
              onClick={() => onSelectStock && onSelectStock({ symbol: item.symbol, companyName, currentPrice: item.currentPrice })}
              style={{ cursor: onSelectStock ? 'pointer' : 'default' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <div className="tbl-logo-frame">
                    <StockLogo symbol={item.symbol} size={30} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tbl-company-name" style={{ fontSize: '0.9rem' }}>{companyName}</div>
                    <div style={{ marginTop: '2px' }}>
                      <span className="mono tbl-ticker">{item.symbol}</span>
                      <span className="tbl-exchange"> · {meta.exchange}</span>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span className={`badge ${isProfitable ? 'badge-profit' : isLoss ? 'badge-loss' : 'th-badge-neutral'}`}>
                    {formatSignedCurrency(pnl)}
                  </span>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.71875rem',
                      fontWeight: 800,
                      color: isProfitable ? '#4ADE80' : isLoss ? '#F87171' : '#CBD5E1',
                      marginTop: '2px'
                    }}
                  >
                    {formatPercent(pnlPercentage)}
                  </div>
                </div>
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
                  <div className="th-col-shares" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Shares Owned</div>
                  <div className="mono tbl-qty">{item.quantity}</div>
                </div>
                <div>
                  <div className="th-col-value" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Current Value</div>
                  <div className="mono tbl-value">{formatCurrency(item.currentValue)}</div>
                </div>
                <div>
                  <div className="th-col-avg-price" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Avg. Purchase Price</div>
                  <div className="mono tbl-cost-price" style={{ fontSize: '0.84375rem' }}>{formatCurrency(item.averageBuyPrice)}</div>
                </div>
                <div>
                  <div className="th-col-stock-price" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>Demo Stock Price</div>
                  <div className="mono tbl-stock-price" style={{ fontSize: '0.84375rem' }}>{formatCurrency(item.currentPrice)}</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-buy"
                  style={{ width: '100%', padding: '7px 12px', fontSize: '0.8125rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onBuy({ symbol: item.symbol, companyName, currentPrice: item.currentPrice });
                  }}
                >
                  <Plus size={13} /> Buy
                </button>
                <button
                  type="button"
                  className="btn btn-sell"
                  style={{ width: '100%', padding: '7px 12px', fontSize: '0.8125rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSell({ symbol: item.symbol, companyName, currentPrice: item.currentPrice, quantity: item.quantity });
                  }}
                >
                  <Minus size={13} /> Sell
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default PortfolioTable;
