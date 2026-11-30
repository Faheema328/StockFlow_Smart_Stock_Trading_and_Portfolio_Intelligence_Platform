import React from 'react';
import { ArrowDownLeft, ArrowUpRight, History, DollarSign } from 'lucide-react';
import { formatCurrency, formatSignedCurrency } from '../../utils/formatters';

export function TradingActivitySummary({ trades = [] }) {
  const buyTrades = trades.filter((t) => t.type === 'BUY');
  const sellTrades = trades.filter((t) => t.type === 'SELL');

  const totalBuyVolume = buyTrades.reduce((acc, t) => acc + (t.totalAmount || 0), 0);
  const totalSellVolume = sellTrades.reduce((acc, t) => acc + (t.totalAmount || 0), 0);
  const totalRealizedPnl = sellTrades.reduce((acc, t) => acc + (t.profitLoss || 0), 0);

  const buyPercentage = trades.length > 0 ? (buyTrades.length / trades.length) * 100 : 0;
  const sellPercentage = trades.length > 0 ? (sellTrades.length / trades.length) * 100 : 0;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: '#ffffff' }}>
            Trading Activity Metrics
          </h3>
          <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Cumulative order volume and transaction distribution
          </p>
        </div>
        <div style={{
          width: '28px',
          height: '28px',
          borderRadius: '6px',
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid var(--border-main)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)'
        }}>
          <History size={14} />
        </div>
      </div>

      {/* Breakdown Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {/* BUY Stats */}
        <div style={{
          padding: '14px',
          backgroundColor: 'rgba(245, 158, 11, 0.04)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(245, 158, 11, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Buy Orders
            </span>
            <span className="badge badge-buy">
              <ArrowDownLeft size={11} /> {buyTrades.length}
            </span>
          </div>
          <div className="mono" style={{ fontSize: '1.1875rem', fontWeight: 700, color: '#ffffff' }}>
            {formatCurrency(totalBuyVolume)}
          </div>
          <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
            {buyPercentage.toFixed(1)}% of total order count
          </span>
        </div>

        {/* SELL Stats */}
        <div style={{
          padding: '14px',
          backgroundColor: 'rgba(239, 68, 68, 0.04)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(239, 68, 68, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Sell Orders
            </span>
            <span className="badge badge-sell">
              <ArrowUpRight size={11} /> {sellTrades.length}
            </span>
          </div>
          <div className="mono" style={{ fontSize: '1.1875rem', fontWeight: 700, color: '#ffffff' }}>
            {formatCurrency(totalSellVolume)}
          </div>
          <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
            {sellPercentage.toFixed(1)}% of total order count
          </span>
        </div>
      </div>

      {/* Realized Profit/Loss Summary */}
      <div style={{
        padding: '12px 14px',
        backgroundColor: 'rgba(255, 255, 255, 0.025)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <DollarSign size={15} color="var(--text-secondary)" />
          <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
            Net Realized Profit / Loss
          </span>
        </div>
        <span className={`badge ${totalRealizedPnl > 0 ? 'badge-profit' : totalRealizedPnl < 0 ? 'badge-loss' : 'badge-neutral'}`}>
          {formatSignedCurrency(totalRealizedPnl)}
        </span>
      </div>
    </div>
  );
}