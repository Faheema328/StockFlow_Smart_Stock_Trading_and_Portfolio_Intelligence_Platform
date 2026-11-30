import React from 'react';
import { StatCard } from '../components/StatCard';
import { StockCard } from '../components/StockCard';
import { StockLogo } from '../components/StockLogo';
import { EmptyState } from '../components/UIStates';
import {
  Wallet,
  Briefcase,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Minus,
  Activity,
  BarChart2
} from 'lucide-react';
import {
  formatCurrency,
  formatSignedCurrency,
  formatPercent,
  formatDateTime
} from '../utils/formatters';

export function Dashboard({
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

  const totalPnl = totalUnrealizedPnl + totalRealizedPnl;
  const netWorth = accountBalance + totalPortfolioValue;
  const returnPct = totalCostBasis > 0 ? (totalUnrealizedPnl / totalCostBasis) * 100 : 0;

  const recentTrades = trades.slice(0, 4);
  const activeHoldings = portfolio.slice(0, 4);

  const ownedMap = portfolio.reduce((acc, item) => {
    acc[item.symbol] = item.quantity;
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Top Header: Command Center */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff' }}>
              Command Center
            </h1>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              backgroundColor: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.6875rem',
              fontWeight: 800,
              color: 'var(--accent-orange)'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-orange)', boxShadow: '0 0 8px var(--accent-orange)' }} />
              SIMULATION ACTIVE
            </span>
          </div>
          <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)' }}>
            Real-time simulated position tracking, cash balance, and execution metrics.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => onNavigate('market')}
        >
          <Plus size={15} /> Trade Equities
        </button>
      </div>

      {/* Primary Metrics Grid with Rich Neon Glows */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px'
      }}>
        <StatCard
          label="Net Worth"
          value={formatCurrency(netWorth)}
          subtext={`Cash: ${formatCurrency(accountBalance)}`}
          icon={Activity}
          accentColor="#ffffff"
          neonColor="amber"
        />

        <StatCard
          label="Available Cash"
          value={formatCurrency(accountBalance)}
          subtext="Simulated purchasing power"
          icon={Wallet}
          accentColor="#22C55E"
          neonColor="green"
        />

        <StatCard
          label="Portfolio Value"
          value={formatCurrency(totalPortfolioValue)}
          subtext={`Cost basis: ${formatCurrency(totalCostBasis)}`}
          icon={Briefcase}
          accentColor="#60A5FA"
          neonColor="blue"
        />

        <StatCard
          label="Total P/L"
          value={formatSignedCurrency(totalPnl)}
          subtext={`Unrealized: ${formatCurrency(totalUnrealizedPnl)} | Realized: ${formatCurrency(totalRealizedPnl)}`}
          badgeText={totalPnl > 0 ? 'Profit' : totalPnl < 0 ? 'Loss' : 'Neutral'}
          badgeType={totalPnl > 0 ? 'profit' : totalPnl < 0 ? 'loss' : 'neutral'}
          icon={TrendingUp}
          neonColor={totalPnl > 0 ? 'green' : totalPnl < 0 ? 'pink' : undefined}
        />
      </div>

      {/* Concise Performance Snapshot Banner */}
      <div style={{
        padding: '16px 22px',
        background: 'linear-gradient(180deg, #12131C 0%, #0C0D14 100%)',
        border: '1px solid rgba(167, 139, 250, 0.35)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.6), 0 0 16px rgba(167, 139, 250, 0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '9px',
            backgroundColor: 'rgba(167, 139, 250, 0.12)',
            border: '1px solid rgba(167, 139, 250, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-purple)',
            boxShadow: '0 0 10px rgba(167, 139, 250, 0.2)'
          }}>
            <BarChart2 size={19} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff' }}>
              Performance Snapshot • {portfolio.length} Active Positions
            </div>
            <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>
              Total Cost Basis: {formatCurrency(totalCostBasis)} • Unrealized Return:{' '}
              <span style={{ color: returnPct >= 0 ? 'var(--profit-text)' : 'var(--loss-text)', fontWeight: 700 }}>
                {formatPercent(returnPct)}
              </span>
            </div>
          </div>
        </div>

        <button
          className="btn btn-secondary"
          style={{
            fontSize: '0.8125rem',
            borderColor: 'rgba(167, 139, 250, 0.35)',
            color: 'var(--accent-purple)'
          }}
          onClick={() => onNavigate('performance')}
        >
          View Performance <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Market Snapshot */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>Market Snapshot</h2>
            <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Curated simulated equities ready for trading</p>
          </div>
          <button
            className="btn btn-secondary"
            style={{ fontSize: '0.75rem', padding: '5px 12px' }}
            onClick={() => onNavigate('market')}
          >
            View Market ({stocks.length}) <ArrowUpRight size={13} />
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '14px'
        }}>
          {stocks.slice(0, 4).map((stock) => (
            <StockCard
              key={stock.symbol}
              stock={stock}
              ownedQuantity={ownedMap[stock.symbol] || 0}
              onBuy={onBuy}
              onSell={onSell}
            />
          ))}
        </div>
      </section>

      {/* Two Column Section: Active Holdings Summary & Recent Activity Summary */}
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Active Holdings Summary */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>Active Holdings</h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Positions currently held in portfolio</p>
            </div>
            {portfolio.length > 0 && (
              <button
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                onClick={() => onNavigate('portfolio')}
              >
                View Portfolio ({portfolio.length}) <ArrowUpRight size={13} />
              </button>
            )}
          </div>

          {portfolio.length === 0 ? (
            <EmptyState
              title="No holdings yet"
              message="Your portfolio holdings will appear here after your first simulated order."
              actionText="View Market"
              onAction={() => onNavigate('market')}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeHoldings.map((item) => {
                const pnl = item.unrealizedProfitLoss || 0;
                const isProfitable = pnl > 0;
                const isLoss = pnl < 0;
                const cost = item.averageBuyPrice * item.quantity;
                const pnlPct = cost > 0 ? (pnl / cost) * 100 : 0;

                return (
                  <div
                    key={item.symbol}
                    className="card"
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <StockLogo symbol={item.symbol} size={30} />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className="mono" style={{
                            fontWeight: 800,
                            fontSize: '0.875rem',
                            color: '#ffffff'
                          }}>
                            {item.symbol}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            {item.quantity} share{item.quantity === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="mono" style={{ fontSize: '0.71875rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                          Avg: {formatCurrency(item.averageBuyPrice)} • Val: {formatCurrency(item.currentValue)}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span className={`badge ${isProfitable ? 'badge-profit' : isLoss ? 'badge-loss' : 'badge-neutral'}`}>
                          {formatSignedCurrency(pnl)}
                        </span>
                        <div style={{
                          fontSize: '0.6875rem',
                          color: isProfitable ? 'var(--profit-text)' : isLoss ? 'var(--loss-text)' : 'var(--text-tertiary)',
                          marginTop: '2px',
                          fontWeight: 700,
                          textAlign: 'right'
                        }}>
                          {formatPercent(pnlPct)}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          className="btn btn-buy"
                          style={{ padding: '5px 9px', fontSize: '0.71875rem' }}
                          onClick={() => onBuy({ symbol: item.symbol, currentPrice: item.currentPrice })}
                          title="Buy more shares"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          className="btn btn-sell"
                          style={{ padding: '5px 9px', fontSize: '0.71875rem' }}
                          onClick={() => onSell({ symbol: item.symbol, currentPrice: item.currentPrice, quantity: item.quantity })}
                          title="Sell shares"
                        >
                          <Minus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Activity Summary */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#ffffff' }}>Recent Activity</h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Latest order executions</p>
            </div>
            {trades.length > 0 && (
              <button
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                onClick={() => onNavigate('trades')}
              >
                View Ledger ({trades.length}) <ArrowUpRight size={13} />
              </button>
            )}
          </div>

          {recentTrades.length === 0 ? (
            <EmptyState
              title="No trades yet"
              message="Your executed trades will be logged here."
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentTrades.map((trade) => {
                const isBuy = trade.type === 'BUY';
                const hasPnl = !isBuy && trade.profitLoss !== null && trade.profitLoss !== undefined;
                const pnl = trade.profitLoss || 0;

                return (
                  <div
                    key={trade.id}
                    className="card"
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <StockLogo symbol={trade.symbol} size={28} />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className={`badge ${isBuy ? 'badge-buy' : 'badge-sell'}`}>
                            {isBuy ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
                            {trade.type}
                          </span>
                          <span className="mono" style={{ fontWeight: 800, fontSize: '0.84375rem', color: '#ffffff' }}>
                            {trade.symbol}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            • {trade.quantity} @ {formatCurrency(trade.price)}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                          {formatDateTime(trade.timestamp)}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div className="mono" style={{ fontSize: '0.84375rem', fontWeight: 700, color: '#ffffff' }}>
                        {formatCurrency(trade.totalAmount)}
                      </div>
                      {hasPnl ? (
                        <span className={`badge ${pnl > 0 ? 'badge-profit' : pnl < 0 ? 'badge-loss' : 'badge-neutral'}`} style={{ marginTop: '2px' }}>
                          {formatSignedCurrency(pnl)}
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>Settled</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
export default Dashboard;