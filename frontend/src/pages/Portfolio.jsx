import React from 'react';
import { PortfolioTable } from '../components/PortfolioTable';
import { EmptyState } from '../components/UIStates';
import { Briefcase, TrendingUp, Layers } from 'lucide-react';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../utils/formatters';

export function Portfolio({ portfolio = [], onBuy, onSell, onNavigate, onSelectStock }) {
  const totalValue = portfolio.reduce((acc, item) => acc + (item.currentValue || 0), 0);
  const totalInvested = portfolio.reduce((acc, item) => acc + (item.averageBuyPrice * item.quantity), 0);
  const totalUnrealizedPnl = portfolio.reduce((acc, item) => acc + (item.unrealizedProfitLoss || 0), 0);
  const totalReturnPct = totalInvested > 0 ? (totalUnrealizedPnl / totalInvested) * 100 : 0;
  const totalSharesCount = portfolio.reduce((acc, i) => acc + i.quantity, 0);

  const isPnlPositive = totalUnrealizedPnl > 0;
  const isPnlNegative = totalUnrealizedPnl < 0;
  const pnlBadgeClass = isPnlPositive ? 'badge-profit' : isPnlNegative ? 'badge-loss' : 'th-badge-neutral';
  const pnlBadgeLabel = isPnlPositive ? 'Profit' : isPnlNegative ? 'Loss' : 'Break-even';

  return (
    <div className="ptf-page">
      {/* ═══ MAIN HEADER (BLUE-TO-CYAN GRADIENT + GLOWING AMBER BADGE) ═══ */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px', flexWrap: 'wrap' }}>
          <h1
            className="th-heading-cyan-blue"
            style={{
              fontSize: 'clamp(1.5rem, 2.6vw, 1.75rem)',
              fontWeight: 900,
              letterSpacing: '-0.035em',
              lineHeight: 1.15
            }}
          >
            Your Portfolio
          </h1>
          <span className="th-transactions-badge">
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#F59E0B',
              boxShadow: '0 0 8px #F59E0B'
            }} />
            {portfolio.length} {portfolio.length === 1 ? 'COMPANY OWNED' : 'COMPANIES OWNED'}
          </span>
        </div>
        <p style={{ fontSize: '0.84375rem', color: '#CBD5E1', lineHeight: 1.45 }}>
          View the companies you own, what you paid for them, and your current estimated profit or loss.
        </p>
      </div>

      {/* ═══ PORTFOLIO SUMMARY METRIC CARDS (ONE COMPACT ROW ON DESKTOP) ═══ */}
      <div className="ptf-summary-grid">
        {/* 1. Portfolio Valuation Card — Blue */}
        <div className="pf-metric-card pf-metric-blue">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Portfolio Value
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(59, 130, 246, 0.18)',
              border: '1px solid rgba(96, 165, 250, 0.52)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#60A5FA',
              boxShadow: '0 0 14px rgba(59, 130, 246, 0.28)'
            }}>
              <Briefcase size={16} />
            </div>
          </div>
          <div>
            <div
              className="mono ptf-value-blue-gradient"
              style={{ fontSize: '1.625rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}
            >
              {formatCurrency(totalValue)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              Total Paid: {formatCurrency(totalInvested)}
            </div>
          </div>
        </div>

        {/* 2. Current Estimated Profit or Loss Card — Green (or Red if negative) */}
        <div className={`pf-metric-card ${isPnlNegative ? 'ptf-metric-red' : 'pf-metric-green'}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Current Estimated Profit or Loss
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: isPnlNegative ? 'rgba(239, 68, 68, 0.18)' : 'rgba(34, 197, 94, 0.18)',
              border: `1px solid ${isPnlNegative ? 'rgba(248, 113, 113, 0.52)' : 'rgba(74, 222, 128, 0.52)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isPnlNegative ? '#F87171' : '#4ADE80',
              boxShadow: `0 0 14px ${isPnlNegative ? 'rgba(239, 68, 68, 0.28)' : 'rgba(34, 197, 94, 0.28)'}`
            }}>
              <TrendingUp size={16} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
              <span
                className="mono"
                style={{
                  fontSize: '1.625rem',
                  fontWeight: 800,
                  color: isPnlNegative ? '#F87171' : '#4ADE80',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1
                }}
              >
                {formatSignedCurrency(totalUnrealizedPnl)}
              </span>
              <span className={`badge ${pnlBadgeClass}`}>
                {pnlBadgeLabel}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              {formatPercent(totalReturnPct)} return on stocks you own
            </div>
          </div>
        </div>

        {/* 3. Companies Owned Card — Amber */}
        <div className="pf-metric-card pf-metric-amber">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{
              fontSize: '0.71875rem',
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}>
              Companies Owned
            </span>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: 'rgba(245, 158, 11, 0.18)',
              border: '1px solid rgba(251, 191, 36, 0.52)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FBBF24',
              boxShadow: '0 0 14px rgba(245, 158, 11, 0.28)'
            }}>
              <Layers size={16} />
            </div>
          </div>
          <div>
            <div
              className="mono"
              style={{ fontSize: '1.625rem', fontWeight: 800, color: '#FCD34D', letterSpacing: '-0.03em', lineHeight: 1.1 }}
            >
              {portfolio.length}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '6px', fontWeight: 500 }}>
              {portfolio.length > 0 ? `${totalSharesCount} total shares owned` : 'No investments yet'}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ YOUR INVESTMENTS SECTION ═══ */}
      <section>
        <div style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <h2
              className="th-heading-amber-orange"
              style={{ fontSize: '1.125rem', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.2 }}
            >
              Your Investments
            </h2>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '2px 9px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.48)',
              color: '#FCD34D',
              fontSize: '0.71875rem',
              fontWeight: 800,
              boxShadow: '0 0 10px rgba(245, 158, 11, 0.18)'
            }}>
              {portfolio.length}
            </span>
          </div>
          <p style={{ fontSize: '0.8125rem', color: '#CBD5E1', marginTop: '2px' }}>
            Average price paid and current estimated value for each company
          </p>
          <div style={{
            width: '72px',
            height: '2.5px',
            borderRadius: 'var(--radius-full)',
            background: 'linear-gradient(90deg, #F59E0B 0%, #F97316 65%, transparent 100%)',
            marginTop: '5px',
            boxShadow: '0 0 10px rgba(245, 158, 11, 0.4)'
          }} />
        </div>

        {portfolio.length === 0 ? (
          <div className="card pf-panel-blue" style={{ padding: '12px' }}>
            <EmptyState
              title="No investments yet"
              message="Companies you buy will appear here after your first practice trade."
              actionText="Explore Companies"
              onAction={() => onNavigate('market')}
            />
          </div>
        ) : (
          <PortfolioTable holdings={portfolio} onBuy={onBuy} onSell={onSell} onSelectStock={onSelectStock} />
        )}
      </section>
    </div>
  );
}
export default Portfolio;
