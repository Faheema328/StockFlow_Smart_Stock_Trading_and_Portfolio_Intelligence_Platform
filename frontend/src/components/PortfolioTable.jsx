import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../utils/formatters';

export function PortfolioTable({ holdings = [], onBuy, onSell }) {
  if (!holdings || holdings.length === 0) {
    return null;
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th style={{ textAlign: 'right' }}>Shares</th>
            <th style={{ textAlign: 'right' }}>Avg. Buy Price</th>
            <th style={{ textAlign: 'right' }}>Current Price</th>
            <th style={{ textAlign: 'right' }}>Position Value</th>
            <th style={{ textAlign: 'right' }}>Unrealized P/L</th>
            <th style={{ textAlign: 'center' }}>Trade</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((item) => {
            const pnl = item.unrealizedProfitLoss || 0;
            const isProfitable = pnl > 0;
            const isLoss = pnl < 0;
            const investedAmount = item.averageBuyPrice * item.quantity;
            const pnlPercentage = investedAmount > 0 ? (pnl / investedAmount) * 100 : 0;

            return (
              <tr key={item.symbol}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <StockLogo symbol={item.symbol} size={32} />
                    <div>
                      <span
                        className="mono"
                        style={{
                          fontWeight: 800,
                          fontSize: '0.875rem',
                          color: '#ffffff',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {item.symbol}
                      </span>
                      <div style={{ fontSize: '0.71875rem', color: 'var(--text-tertiary)', marginTop: '1px' }}>
                        {item.companyName || item.symbol}
                      </div>
                    </div>
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span className="mono" style={{ fontWeight: 700, color: '#ffffff' }}>
                    {item.quantity}
                  </span>
                </td>
                <td className="mono" style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                  {formatCurrency(item.averageBuyPrice)}
                </td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 600, color: '#ffffff' }}>
                  {formatCurrency(item.currentPrice)}
                </td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 700, color: '#ffffff' }}>
                  {formatCurrency(item.currentValue)}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span
                      className={`badge ${isProfitable ? 'badge-profit' : isLoss ? 'badge-loss' : 'badge-neutral'}`}
                    >
                      {formatSignedCurrency(pnl)}
                    </span>
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        color: isProfitable ? 'var(--profit-text)' : isLoss ? 'var(--loss-text)' : 'var(--text-tertiary)',
                        marginTop: '2px',
                        fontWeight: 700
                      }}
                    >
                      {formatPercent(pnlPercentage)}
                    </span>
                  </div>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <div style={{ display: 'inline-flex', gap: '6px' }}>
                    <button
                      className="btn btn-buy"
                      style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                      onClick={() => onBuy({ symbol: item.symbol, currentPrice: item.currentPrice })}
                      title="Buy more shares"
                    >
                      <Plus size={12} /> Buy
                    </button>
                    <button
                      className="btn btn-sell"
                      style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                      onClick={() => onSell({ symbol: item.symbol, currentPrice: item.currentPrice, quantity: item.quantity })}
                      title="Sell shares"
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
  );
}
export default PortfolioTable;