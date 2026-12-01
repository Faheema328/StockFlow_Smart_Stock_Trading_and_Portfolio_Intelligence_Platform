import React from 'react';
import { PortfolioAllocation } from '../components/analytics/PortfolioAllocation';
import { HoldingPnlBreakdown } from '../components/analytics/HoldingPnlBreakdown';
import { TradingActivitySummary } from '../components/analytics/TradingActivitySummary';
import { TradeHistoryTable } from '../components/TradeHistoryTable';
import { EmptyState } from '../components/UIStates';
import { Activity, Briefcase, DollarSign, TrendingUp, Wallet, Sparkles } from 'lucide-react';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../utils/formatters';

export function Performance({
  accountBalance = 0,
  stocks = [],
  portfolio = [],
  trades = [],
  onBuy,
  onSell,
  onNavigate
}) {
  const totalPortfolioValue = portfolio.reduce((acc, item) => acc + (item.currentValue || 0), 0);
  const totalCostBasis = portfolio.reduce((acc, item) => acc + (item.averageBuyPrice * item.quantity), 0);
  const totalUnrealizedPnl = portfolio.reduce((acc, item) => acc + (item.unrealizedProfitLoss || 0), 0);

  const totalRealizedPnl = trades
    .filter((t) => t.type === 'SELL' && t.profitLoss !== null && t.profitLoss !== undefined)
    .reduce((acc, t) => acc + t.profitLoss, 0);

  const netWorth = accountBalance + totalPortfolioValue;
  const totalReturnPct = totalCostBasis > 0 ? (totalUnrealizedPnl / totalCostBasis) * 100 : 0;

  const hasHoldings = portfolio && portfolio.length > 0;
  const hasTrades = trades && trades.length > 0;

  const unrealizedBadgeClass =
    totalUnrealizedPnl > 0 ? 'badge-profit' : totalUnrealizedPnl < 0 ? 'badge-loss' : 'th-badge-neutral';
  const unrealizedBadgeLabel =
    totalUnrealizedPnl > 0 ? 'Profit' : totalUnrealizedPnl < 0 ? 'Loss' : 'Neutral';

  const realizedBadgeClass =
    totalRealizedPnl > 0 ? 'badge-profit' : totalRealizedPnl < 0 ? 'badge-loss' : 'th-badge-neutral';
  const realizedBadgeLabel =
    totalRealizedPnl > 0 ? 'Profit' : totalRealizedPnl < 0 ? 'Loss' : 'Neutral';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* ═══ 1. MAIN HEADING (AMBER + VIOLET + BLUE + CYAN MULTI-COLOUR GRADIENT) ═══ */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
          <h1
            className="pf-heading-multicolor"
            style={{
              fontSize: 'clamp(1.625rem, 3vw, 2rem)',
              fontWeight: 900,
              letterSpacing: '-0.035em',
              lineHeight: 1.15
            }}
          >
            Your Performance
          </h1>
          <span className="pf-analytics-badge">
            <Sparkles size={12} color="#C084FC" />
            INVESTMENT SUMMARY
          </span>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#CBD5E1', lineHeight: 1.5 }}>
          See how your investments are performing, how your money is divided across companies, and your profit or loss.
        </p>
      </div>

      {/* ═══ 2. SIX COLOUR-CODED PERFORMANCE METRIC CARDS ═══ */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
        gap: '14px'
      }}>
        {/* 1. Total Net Worth — Amber */}
        <div className="pf-metric-card pf-metric-amber">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Total Account Value
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(245, 158, 11, 0.18)', border: '1px solid rgba(251, 191, 36, 0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#FBBF24', boxShadow: '0 0 12px rgba(245, 158, 11, 0.25)'
            }}>
              <Activity size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.5625rem', fontWeight: 800, color: '#FCD34D', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(netWorth)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              Demo Cash + Investments
            </div>
          </div>
        </div>

        {/* 2. Investments Value — Violet */}
        <div className="pf-metric-card pf-metric-violet">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Investments Value
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(167, 139, 250, 0.18)', border: '1px solid rgba(196, 181, 253, 0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#C4B5FD', boxShadow: '0 0 12px rgba(167, 139, 250, 0.25)'
            }}>
              <Briefcase size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.5625rem', fontWeight: 800, color: '#DDD6FE', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(totalPortfolioValue)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              Current value of stocks owned
            </div>
          </div>
        </div>

        {/* 3. Total Amount Paid — Blue */}
        <div className="pf-metric-card pf-metric-blue">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Total Amount Paid
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(59, 130, 246, 0.18)', border: '1px solid rgba(96, 165, 250, 0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#60A5FA', boxShadow: '0 0 12px rgba(59, 130, 246, 0.25)'
            }}>
              <DollarSign size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.5625rem', fontWeight: 800, color: '#93C5FD', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(totalCostBasis)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              Money spent buying current shares
            </div>
          </div>
        </div>

        {/* 4. Current Estimated Profit or Loss — Green */}
        <div className="pf-metric-card pf-metric-green">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Current Estimated Profit or Loss
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(34, 197, 94, 0.18)', border: '1px solid rgba(74, 222, 128, 0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#4ADE80', boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)'
            }}>
              <TrendingUp size={16} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
              <span
                className="mono"
                style={{
                  fontSize: '1.5625rem', fontWeight: 800,
                  color: totalUnrealizedPnl < 0 ? '#F87171' : '#4ADE80',
                  letterSpacing: '-0.03em', lineHeight: 1.1
                }}
              >
                {formatSignedCurrency(totalUnrealizedPnl)}
              </span>
              <span className={`badge ${unrealizedBadgeClass}`}>
                {unrealizedBadgeLabel}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              {formatPercent(totalReturnPct)} return on stocks owned
            </div>
          </div>
        </div>

        {/* 5. Profit or Loss from Completed Trades — Emerald */}
        <div className="pf-metric-card pf-metric-emerald">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Profit or Loss from Completed Trades
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(16, 185, 129, 0.18)', border: '1px solid rgba(52, 211, 153, 0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#34D399', boxShadow: '0 0 12px rgba(16, 185, 129, 0.25)'
            }}>
              <DollarSign size={16} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
              <span
                className="mono"
                style={{
                  fontSize: '1.5625rem', fontWeight: 800,
                  color: totalRealizedPnl < 0 ? '#F87171' : '#34D399',
                  letterSpacing: '-0.03em', lineHeight: 1.1
                }}
              >
                {formatSignedCurrency(totalRealizedPnl)}
              </span>
              <span className={`badge ${realizedBadgeClass}`}>
                {realizedBadgeLabel}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              From shares you already sold
            </div>
          </div>
        </div>

        {/* 6. Available Cash — Bright Green */}
        <div className="pf-metric-card pf-metric-bright-green">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.71875rem', fontWeight: 800, color: '#E2E8F0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Available Cash
            </span>
            <div style={{
              width: '32px', height: '32px', borderRadius: '8px',
              backgroundColor: 'rgba(74, 222, 128, 0.2)', border: '1px solid rgba(134, 239, 172, 0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#86EFAC', boxShadow: '0 0 14px rgba(34, 197, 94, 0.3)'
            }}>
              <Wallet size={16} />
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: '1.5625rem', fontWeight: 800, color: '#86EFAC', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {formatCurrency(accountBalance)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px' }}>
              Available practice balance
            </div>
          </div>
        </div>
      </div>

      {/* ═══ 3 & 4. INVESTMENT BREAKDOWN & ESTIMATED PROFIT/LOSS BY COMPANY ═══ */}
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <section>
          {hasHoldings ? (
            <PortfolioAllocation portfolio={portfolio} stocks={stocks} />
          ) : (
            <div className="card pf-panel-violet" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <EmptyState
                title="No Investment Breakdown Yet"
                message="You'll see how your money is divided across companies after your first purchase."
                actionText="Explore Companies"
                onAction={() => onNavigate('market')}
              />
            </div>
          )}
        </section>

        <section>
          {hasHoldings ? (
            <HoldingPnlBreakdown portfolio={portfolio} />
          ) : (
            <div className="card pf-panel-blue" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <EmptyState
                title="No Investments Owned"
                message="Your estimated profit or loss for each company will appear here."
              />
            </div>
          )}
        </section>
      </div>

      {/* ═══ 5. BUYING & SELLING SUMMARY ═══ */}
      <section style={{ width: '100%' }}>
        {hasTrades ? (
          <TradingActivitySummary trades={trades} />
        ) : (
          <div className="card pf-panel-cyan" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <EmptyState
              title="No Trading Activity"
              message="Buy and sell order totals will appear once you place demo trades."
            />
          </div>
        )}
      </section>

      {/* ═══ 6. RECENT TRADES (FULL-WIDTH, NO INTERNAL SCROLL) ═══ */}
      <section style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h2 className="pf-heading-violet-blue" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
              Recent Trades
            </h2>
            <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '2px' }}>
              Your latest buy and sell orders
            </p>
          </div>
          {hasTrades && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{
                fontSize: '0.75rem',
                padding: '6px 14px',
                borderColor: 'rgba(167, 139, 250, 0.45)',
                color: '#DDD6FE',
                backgroundColor: 'rgba(167, 139, 250, 0.12)',
                boxShadow: '0 0 12px rgba(167, 139, 250, 0.18)'
              }}
              onClick={() => onNavigate('trades')}
            >
              All Trades
            </button>
          )}
        </div>

        {!hasTrades ? (
          <EmptyState
            title="No transactions yet"
            message="Your completed orders will appear here chronologically."
          />
        ) : (
          <TradeHistoryTable trades={trades.slice(0, 5)} noScroll />
        )}
      </section>
    </div>
  );
}
export default Performance;
