import React from 'react';
import { PortfolioTable } from '../components/PortfolioTable';
import { StatCard } from '../components/StatCard';
import { EmptyState } from '../components/UIStates';
import { Briefcase, TrendingUp, Layers, Plus } from 'lucide-react';
import { formatCurrency, formatSignedCurrency, formatPercent } from '../utils/formatters';

export function Portfolio({ portfolio = [], onBuy, onSell, onNavigate }) {
  const totalValue = portfolio.reduce((acc, item) => acc + (item.currentValue || 0), 0);
  const totalInvested = portfolio.reduce((acc, item) => acc + (item.averageBuyPrice * item.quantity), 0);
  const totalUnrealizedPnl = portfolio.reduce((acc, item) => acc + (item.unrealizedProfitLoss || 0), 0);
  const totalReturnPct = totalInvested > 0 ? (totalUnrealizedPnl / totalInvested) * 100 : 0;
  const totalSharesCount = portfolio.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff' }}>
              Holdings Portfolio
            </h1>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '4px 10px',
              backgroundColor: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.6875rem',
              fontWeight: 800,
              color: 'var(--accent-orange)'
            }}>
              {portfolio.length} ACTIVE POSITIONS
            </span>
          </div>
          <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
            Review asset valuations, cost basis tracking, and unrealized returns.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => onNavigate('market')}
        >
          <Plus size={15} /> Buy New Equities
        </button>
      </div>

      {/* Focused Holdings Metrics with Neon Borders */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px'
      }}>
        <StatCard
          label="Portfolio Valuation"
          value={formatCurrency(totalValue)}
          subtext={`Cost Basis: ${formatCurrency(totalInvested)}`}
          icon={Briefcase}
          accentColor="#60A5FA"
          neonColor="blue"
        />

        <StatCard
          label="Unrealized P/L"
          value={formatSignedCurrency(totalUnrealizedPnl)}
          subtext={`${formatPercent(totalReturnPct)} return on open positions`}
          badgeText={totalUnrealizedPnl > 0 ? 'Profit' : totalUnrealizedPnl < 0 ? 'Loss' : 'Neutral'}
          badgeType={totalUnrealizedPnl > 0 ? 'profit' : totalUnrealizedPnl < 0 ? 'loss' : 'neutral'}
          icon={TrendingUp}
          neonColor={totalUnrealizedPnl >= 0 ? 'green' : 'pink'}
        />

        <StatCard
          label="Position Count"
          value={portfolio.length.toString()}
          subtext={portfolio.length > 0 ? `${totalSharesCount} total shares across positions` : 'No active holdings'}
          icon={Layers}
          accentColor="#ffffff"
          neonColor="amber"
        />
      </div>

      {/* Holdings Section */}
      <section>
        <div style={{ marginBottom: '14px' }}>
          <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>Active Positions ({portfolio.length})</h2>
          <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Weighted average buy pricing across your portfolio holdings</p>
        </div>

        {portfolio.length === 0 ? (
          <EmptyState
            title="No active holdings"
            message="Your portfolio positions will appear here after your first simulated trade."
            actionText="Explore Market"
            onAction={() => onNavigate('market')}
          />
        ) : (
          <PortfolioTable holdings={portfolio} onBuy={onBuy} onSell={onSell} />
        )}
      </section>
    </div>
  );
}
export default Portfolio;