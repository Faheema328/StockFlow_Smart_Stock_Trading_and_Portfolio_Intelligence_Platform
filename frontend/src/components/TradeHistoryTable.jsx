import React from 'react';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { formatCurrency, formatSignedCurrency, formatDateTime } from '../utils/formatters';

export function TradeHistoryTable({ trades = [] }) {
  if (!trades || trades.length === 0) {
    return null;
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Execution Time</th>
            <th>Type</th>
            <th>Asset</th>
            <th style={{ textAlign: 'right' }}>Shares</th>
            <th style={{ textAlign: 'right' }}>Price</th>
            <th style={{ textAlign: 'right' }}>Total Amount</th>
            <th style={{ textAlign: 'right' }}>Realized P/L</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => {
            const isBuy = trade.type === 'BUY';
            const hasPnl = !isBuy && trade.profitLoss !== null && trade.profitLoss !== undefined;
            const pnl = trade.profitLoss || 0;
            const isProfit = pnl > 0;
            const isLoss = pnl < 0;

            return (
              <tr key={trade.id}>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.78125rem' }}>
                  {formatDateTime(trade.timestamp)}
                </td>
                <td>
                  <span className={`badge ${isBuy ? 'badge-buy' : 'badge-sell'}`}>
                    {isBuy ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                    {trade.type}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <StockLogo symbol={trade.symbol} size={26} />
                    <span
                      className="mono"
                      style={{
                        fontWeight: 800,
                        fontSize: '0.875rem',
                        color: '#ffffff'
                      }}
                    >
                      {trade.symbol}
                    </span>
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span className="mono" style={{ fontWeight: 700, color: '#ffffff' }}>
                    {trade.quantity}
                  </span>
                </td>
                <td className="mono" style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                  {formatCurrency(trade.price)}
                </td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 700, color: '#ffffff' }}>
                  {formatCurrency(trade.totalAmount)}
                </td>
                <td style={{ textAlign: 'right' }}>
                  {hasPnl ? (
                    <span className={`badge ${isProfit ? 'badge-profit' : isLoss ? 'badge-loss' : 'badge-neutral'}`}>
                      {formatSignedCurrency(pnl)}
                    </span>
                  ) : (
                    <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export default TradeHistoryTable;