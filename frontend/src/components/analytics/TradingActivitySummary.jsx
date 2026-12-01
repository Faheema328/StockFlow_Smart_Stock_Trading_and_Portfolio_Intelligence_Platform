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

  const isNetPositive = totalRealizedPnl > 0;
  const isNetNegative = totalRealizedPnl < 0;

  return (
    <div className="card pf-panel-cyan" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 className="heading-gradient-cyan" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
            Buying &amp; Selling Summary
          </h3>
          <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '2px' }}>
            Total money spent buying and received from sales
          </p>
        </div>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '9px',
          backgroundColor: 'rgba(6, 182, 212, 0.18)',
          border: '1px solid rgba(34, 211, 238, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#22D3EE',
          boxShadow: '0 0 14px rgba(6, 182, 212, 0.28)'
        }}>
          <History size={17} />
        </div>
      </div>

      {/* Breakdown Cards: Buy (Green) & Sell (Red) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {/* BUY Stats — Green */}
        <div className="pf-trade-box-buy">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#DCFCE7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Buy Orders
            </span>
            <span className="badge th-badge-buy-bright">
              <ArrowDownLeft size={12} /> {buyTrades.length}
            </span>
          </div>
          <div className="mono" style={{ fontSize: '1.3125rem', fontWeight: 800, color: '#4ADE80' }}>
            {formatCurrency(totalBuyVolume)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>
            {buyPercentage.toFixed(1)}% of total orders
          </span>
        </div>

        {/* SELL Stats — Red */}
        <div className="pf-trade-box-sell">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#FEE2E2', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Sell Orders
            </span>
            <span className="badge th-badge-sell-bright">
              <ArrowUpRight size={12} /> {sellTrades.length}
            </span>
          </div>
          <div className="mono" style={{ fontSize: '1.3125rem', fontWeight: 800, color: '#F87171' }}>
            {formatCurrency(totalSellVolume)}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>
            {sellPercentage.toFixed(1)}% of total orders
          </span>
        </div>
      </div>

      {/* Net Realized Profit/Loss Summary — Green if >0, Red if <0, Amber if 0 */}
      <div style={{
        padding: '13px 16px',
        background: isNetPositive
          ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.14) 0%, rgba(16, 185, 129, 0.06) 100%)'
          : isNetNegative
          ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.14) 0%, rgba(220, 38, 38, 0.06) 100%)'
          : 'linear-gradient(135deg, rgba(245, 158, 11, 0.14) 0%, rgba(217, 119, 6, 0.06) 100%)',
        borderRadius: 'var(--radius-sm)',
        border: isNetPositive
          ? '1px solid rgba(34, 197, 94, 0.48)'
          : isNetNegative
          ? '1px solid rgba(239, 68, 68, 0.48)'
          : '1px solid rgba(245, 158, 11, 0.48)',
        boxShadow: isNetPositive
          ? '0 0 14px rgba(34, 197, 94, 0.16)'
          : isNetNegative
          ? '0 0 14px rgba(239, 68, 68, 0.16)'
          : '0 0 14px rgba(245, 158, 11, 0.16)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <DollarSign
            size={16}
            color={isNetPositive ? '#4ADE80' : isNetNegative ? '#F87171' : '#FBBF24'}
          />
          <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: '#F1F5F9' }}>
            Profit or Loss from Completed Trades
          </span>
        </div>
        <span
          className={`badge ${isNetPositive ? 'badge-profit' : isNetNegative ? 'badge-loss' : 'badge-orange'}`}
          style={{
            fontSize: '0.8125rem',
            padding: '4px 12px',
            boxShadow: isNetPositive
              ? '0 0 10px rgba(34, 197, 94, 0.25)'
              : isNetNegative
              ? '0 0 10px rgba(239, 68, 68, 0.25)'
              : '0 0 10px rgba(245, 158, 11, 0.25)'
          }}
        >
          {formatSignedCurrency(totalRealizedPnl)}
        </span>
      </div>
    </div>
  );
}
export default TradingActivitySummary;
