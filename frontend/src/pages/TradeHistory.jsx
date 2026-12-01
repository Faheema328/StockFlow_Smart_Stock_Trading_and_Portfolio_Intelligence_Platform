import React, { useState } from 'react';
import { TradeHistoryTable } from '../components/TradeHistoryTable';
import { EmptyState } from '../components/UIStates';
import { History, ArrowDownLeft, ArrowUpRight, DollarSign, Layers } from 'lucide-react';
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

  const pnlStatusLabel = totalRealizedPnl > 0 ? 'Profit' : totalRealizedPnl < 0 ? 'Loss' : 'Neutral';
  const pnlStatusClass =
    totalRealizedPnl > 0
      ? 'badge-profit'
      : totalRealizedPnl < 0
      ? 'badge-loss'
      : 'th-badge-neutral';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* ═══ 1. MAIN HEADING (CYAN-TO-BLUE GRADIENT) ═══ */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <h1
              className="th-heading-cyan-blue"
              style={{
                fontSize: 'clamp(1.625rem, 3vw, 2rem)',
                fontWeight: 900,
                letterSpacing: '-0.035em',
                lineHeight: 1.15
              }}
            >
              Your Trading History
            </h1>
            <span className="th-transactions-badge">
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#F59E0B',
                boxShadow: '0 0 8px #F59E0B'
              }} />
              {trades.length} {trades.length === 1 ? 'ORDER' : 'ORDERS'}
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#CBD5E1', lineHeight: 1.5 }}>
            See every buy and sell order you placed, the companies you traded, and your profit or loss from completed trades.
          </p>
      </div>

      {/* ═══ 2. COLOURFUL NEON SUMMARY METRIC CARDS ═══ */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px'
      }}>
        {/* Card 1: Total Trades — Cyan */}
        <div className="th-metric-card th-metric-cyan">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Total Trades
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(6, 182, 212, 0.18)',
              border: '1px solid rgba(34, 211, 238, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#22D3EE',
              boxShadow: '0 0 12px rgba(6, 182, 212, 0.25)'
            }}>
              <History size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.625rem', fontWeight: 800, color: '#67E8F9', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {trades.length}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              {buyTrades.length} Buys • {sellTrades.length} Sells
            </div>
          </div>
        </div>

        {/* Card 2: Total Spent Buying — Amber */}
        <div className="th-metric-card th-metric-amber">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Total Spent Buying
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(245, 158, 11, 0.18)',
              border: '1px solid rgba(251, 191, 36, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FBBF24',
              boxShadow: '0 0 12px rgba(245, 158, 11, 0.25)'
            }}>
              <ArrowDownLeft size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.625rem', fontWeight: 800, color: '#FCD34D', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(totalBuyVolume)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              Total money spent on purchases
            </div>
          </div>
        </div>

        {/* Card 3: Total Received Selling — Pink/Red */}
        <div className="th-metric-card th-metric-pink">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Total Received Selling
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(236, 72, 153, 0.18)',
              border: '1px solid rgba(244, 114, 182, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F472B6',
              boxShadow: '0 0 12px rgba(236, 72, 153, 0.25)'
            }}>
              <ArrowUpRight size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.625rem', fontWeight: 800, color: '#FDA4AF', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(totalSellVolume)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              Total money received from sales
            </div>
          </div>
        </div>

        {/* Card 4: Profit or Loss from Completed Trades — Green */}
        <div className="th-metric-card th-metric-green">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Profit or Loss from Completed Trades
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(34, 197, 94, 0.18)',
              border: '1px solid rgba(74, 222, 128, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4ADE80',
              boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)'
            }}>
              <DollarSign size={16} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
              <span
                className="mono"
                style={{
                  fontSize: '1.625rem',
                  fontWeight: 800,
                  color: totalRealizedPnl < 0 ? '#F87171' : '#4ADE80',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1
                }}
              >
                {formatSignedCurrency(totalRealizedPnl)}
              </span>
              <span className={`badge ${pnlStatusClass}`}>
                {pnlStatusLabel}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              Net profit or loss from shares you sold
            </div>
          </div>
        </div>
      </div>

      {/* ═══ 3 & 4. ORDER HISTORY HEADING + COLOUR-CODED FILTER BUTTONS ═══ */}
      <section>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h2
                className="th-heading-amber-orange"
                style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.2 }}
              >
                Completed &amp; Past Orders
              </h2>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '2px 10px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(245, 158, 11, 0.14)',
                border: '1px solid rgba(245, 158, 11, 0.48)',
                color: '#FCD34D',
                fontSize: '0.75rem',
                fontWeight: 800,
                boxShadow: '0 0 10px rgba(245, 158, 11, 0.18)'
              }}>
                <Layers size={11} />
                {filteredTrades.length} {filteredTrades.length === 1 ? 'Order' : 'Orders'}
              </span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '4px' }}>
              Complete record of all your demo buy and sell orders
            </p>
            <div style={{
              width: '84px',
              height: '3px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(90deg, #F59E0B 0%, #F97316 65%, transparent 100%)',
              marginTop: '8px',
              boxShadow: '0 0 10px rgba(245, 158, 11, 0.4)'
            }} />
          </div>

          {/* Filter Buttons: All Trades (Amber), BUY (Green), SELL (Red) */}
          <div className="th-filter-group" role="group" aria-label="Filter trades by type">
            <button
              id="filter-trades-all"
              type="button"
              onClick={() => setFilter('ALL')}
              className={`th-filter-btn th-filter-btn--all ${filter === 'ALL' ? 'is-active' : ''}`}
            >
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#F59E0B',
                boxShadow: filter === 'ALL' ? '0 0 8px #F59E0B' : 'none'
              }} />
              All Trades
            </button>

            <button
              id="filter-trades-buy"
              type="button"
              onClick={() => setFilter('BUY')}
              className={`th-filter-btn th-filter-btn--buy ${filter === 'BUY' ? 'is-active' : ''}`}
            >
              <ArrowDownLeft size={14} color={filter === 'BUY' ? '#4ADE80' : '#22C55E'} />
              BUY
            </button>

            <button
              id="filter-trades-sell"
              type="button"
              onClick={() => setFilter('SELL')}
              className={`th-filter-btn th-filter-btn--sell ${filter === 'SELL' ? 'is-active' : ''}`}
            >
              <ArrowUpRight size={14} color={filter === 'SELL' ? '#FCA5A5' : '#EF4444'} />
              SELL
            </button>
          </div>
        </div>

        {/* ═══ 5. ENHANCED TRADE HISTORY TABLE ═══ */}
        {filteredTrades.length === 0 ? (
          <EmptyState
            title="No trades found"
            message={
              filter === 'ALL'
                ? 'Your completed buy and sell transactions will appear here.'
                : `No ${filter} transactions recorded yet.`
            }
          />
        ) : (
          <TradeHistoryTable trades={filteredTrades} />
        )}
      </section>
    </div>
  );
}
export default TradeHistory;
