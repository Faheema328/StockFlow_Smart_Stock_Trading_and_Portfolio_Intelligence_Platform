import React from 'react';
import { StatCard } from '../components/StatCard';
import { PortfolioAllocation } from '../components/analytics/PortfolioAllocation';
import { HoldingPnlBreakdown } from '../components/analytics/HoldingPnlBreakdown';
import { TradingActivitySummary } from '../components/analytics/TradingActivitySummary';
import { TradeHistoryTable } from '../components/TradeHistoryTable';
import { EmptyState } from '../components/UIStates';
import { Activity, Briefcase, DollarSign, TrendingUp, Wallet, Plus } from 'lucide-react';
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff' }}>
              Performance Intelligence
            </h1>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '4px 10px',
              backgroundColor: 'rgba(167, 139, 250, 0.1)',
              border: '1px solid rgba(167, 139, 250, 0.35)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.6875rem',
              fontWeight: 800,
              color: 'var(--accent-purple)'
            }}>
              PORTFOLIO ANALYTICS
            </span>
          </div>
          <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
            Aggregated valuation, realized/unrealized returns, and asset allocation breakdown.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => onNavigate('market')}
        >
          <Plus size={15} /> Trade Equities
        </button>
      </div>

      {/* Feature 1: Performance Overview Metric Cards with Neon Highlights */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: '12px'
      }}>
        <StatCard
          label="Total Net Worth"
          value={formatCurrency(netWorth)}
          subtext="Cash + Active Holdings"
          icon={Activity}
          accentColor="#ffffff"
          neonColor="amber"
        />

        <StatCard
          label="Portfolio Value"
          value={formatCurrency(totalPortfolioValue)}
          subtext="Market value of assets"
          icon={Briefcase}
          accentColor="#A78BFA"
          neonColor="purple"
        />

        <StatCard
          label="Total Cost Basis"
          value={formatCurrency(totalCostBasis)}
          subtext="Total capital invested"
          icon={DollarSign}
          accentColor="#60A5FA"
          neonColor="blue"
        />

        <StatCard
          label="Unrealized P/L"
          value={formatSignedCurrency(totalUnrealizedPnl)}
          subtext={`${formatPercent(totalReturnPct)} open returns`}
          badgeText={totalUnrealizedPnl > 0 ? 'Profit' : totalUnrealizedPnl < 0 ? 'Loss' : 'Neutral'}
          badgeType={totalUnrealizedPnl > 0 ? 'profit' : totalUnrealizedPnl < 0 ? 'loss' : 'neutral'}
          icon={TrendingUp}
          neonColor={totalUnrealizedPnl >= 0 ? 'green' : 'pink'}
        />

        <StatCard
          label="Realized P/L"
          value={formatSignedCurrency(totalRealizedPnl)}
          subtext="From closed sell trades"
          badgeText={totalRealizedPnl > 0 ? 'Profit' : totalRealizedPnl < 0 ? 'Loss' : 'Neutral'}
          badgeType={totalRealizedPnl > 0 ? 'profit' : totalRealizedPnl < 0 ? 'loss' : 'neutral'}
          icon={DollarSign}
          neonColor={totalRealizedPnl >= 0 ? 'green' : 'pink'}
        />

        <StatCard
          label="Available Cash"
          value={formatCurrency(accountBalance)}
          subtext="Unallocated purchasing power"
          icon={Wallet}
          accentColor="#22C55E"
          neonColor="green"
        />
      </div>

      {/* Feature 2 & Feature 3: Portfolio Allocation & Unrealized P/L by Holding */}
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Allocation */}
        <section>
          {hasHoldings ? (
            <PortfolioAllocation portfolio={portfolio} stocks={stocks} />
          ) : (
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <EmptyState
                title="No Portfolio Allocation"
                message="Asset allocation breakdown will appear after you execute your first buy order."
                actionText="Explore Market"
                onAction={() => onNavigate('market')}
              />
            </div>
          )}
        </section>

        {/* P/L Breakdown by Asset */}
        <section>
          {hasHoldings ? (
            <HoldingPnlBreakdown portfolio={portfolio} />
          ) : (
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <EmptyState
                title="No Open Positions"
                message="Asset-level profit and loss metrics will be tracked here."
              />
            </div>
          )}
        </section>
      </div>

      {/* Feature 4 & Feature 5: Trading Activity Summary & Performance Timeline */}
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Trading Activity Summary */}
        <section>
          {hasTrades ? (
            <TradingActivitySummary trades={trades} />
          ) : (
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <EmptyState
                title="No Trading Activity"
                message="Order volume and execution metrics will accumulate as trades occur."
              />
            </div>
          )}
        </section>

        {/* Recent Performance Activity Ledger */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>Performance Activity</h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Recent execution entries</p>
            </div>
            {hasTrades && (
              <button
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 12px' }}
                onClick={() => onNavigate('trades')}
              >
                All Trades
              </button>
            )}
          </div>

          {!hasTrades ? (
            <EmptyState
              title="No transactions yet"
              message="Your completed orders will be listed chronologically."
            />
          ) : (
            <TradeHistoryTable trades={trades.slice(0, 5)} />
          )}
        </section>
      </div>
    </div>
  );
}
export default Performance;