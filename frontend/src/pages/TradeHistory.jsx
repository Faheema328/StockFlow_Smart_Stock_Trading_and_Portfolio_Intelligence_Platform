import React, { useState } from 'react';
import { TradeHistoryTable } from '../components/TradeHistoryTable';
import { StatCard } from '../components/StatCard';
import { EmptyState } from '../components/UIStates';
import { History, ArrowDownLeft, ArrowUpRight, DollarSign } from 'lucide-react';
import { formatCurrency, formatSignedCurrency } from '../utils/formatters';

export function TradeHistory({ trades = [] }) {
  const [filter, setFilter] = useState('ALL'); // 'ALL', 'BUY', 'SELL'

  const buyTrades = trades.filter((t) => t.type === 'BUY');
  const sellTrades = trades.filter((t) => t.type === 'SELL');

  const totalBuyVolume = buyTrades.reduce((acc, t) => acc + (t.totalAmount || 0), 0);
  const totalSellVolume = sellTrades.reduce((acc, t) => acc + (t.totalAmount || 0), 0);
  const totalRealizedPnl = sellTrades.reduce((acc, t) => acc + (t.profitLoss || 0), 0);

  const filteredTrades = trades.filter((t) => {
    if (filter === 'ALL') return true;
    return t.type === filter;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff' }}>
            Trade History & Audit Ledger
          </h1>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '3px 8px',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.6875rem',
            fontWeight: 700,
            color: 'var(--accent-orange)'
          }}>
            {trades.length} TRANSACTIONS
          </span>
        </div>
        <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
          Review your chronological order execution history and closed position returns.
        </p>
      </div>

      {/* Summary Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px'
      }}>
        <StatCard
          label="Total Trades"
          value={trades.length.toString()}
          subtext={`${buyTrades.length} Buys • ${sellTrades.length} Sells`}
          icon={History}
          accentColor="#ffffff"
        />

        <StatCard
          label="Total Buy Capital"
          value={formatCurrency(totalBuyVolume)}
          subtext="Cumulative purchases"
          icon={ArrowDownLeft}
          accentColor="var(--accent-orange)"
        />

        <StatCard
          label="Total Sell Proceeds"
          value={formatCurrency(totalSellVolume)}
          subtext="Cumulative divestments"
          icon={ArrowUpRight}
          accentColor="var(--loss-text)"
        />

        <StatCard
          label="Realized Profit / Loss"
          value={formatSignedCurrency(totalRealizedPnl)}
          subtext="Net closed position returns"
          badgeText={totalRealizedPnl > 0 ? 'Profit' : totalRealizedPnl < 0 ? 'Loss' : 'Neutral'}
          badgeType={totalRealizedPnl > 0 ? 'profit' : totalRealizedPnl < 0 ? 'loss' : 'neutral'}
          icon={DollarSign}
        />
      </div>

      {/* Filter Tabs & Ledger Table */}
      <section>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '14px'
        }}>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 600, color: '#ffffff' }}>Order Ledger ({filteredTrades.length})</h2>
            <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Historical immutable order records</p>
          </div>

          {/* Filter Pills */}
          <div style={{
            display: 'flex',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '3px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-main)',
            gap: '3px'
          }}>
            {['ALL', 'BUY', 'SELL'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  border: filter === f ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid transparent',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: filter === f ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                  color: filter === f ? 'var(--accent-orange)' : 'var(--text-secondary)',
                  boxShadow: filter === f ? '0 0 10px rgba(245, 158, 11, 0.12)' : 'none',
                  transition: 'all 0.12s ease'
                }}
              >
                {f === 'ALL' ? 'All Trades' : f}
              </button>
            ))}
          </div>
        </div>

        {filteredTrades.length === 0 ? (
          <EmptyState
            title="No trades found"
            message="Your completed trades will appear here."
          />
        ) : (
          <TradeHistoryTable trades={filteredTrades} />
        )}
      </section>
    </div>
  );
}