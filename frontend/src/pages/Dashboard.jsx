import React from 'react';
import { StatCard } from '../components/StatCard';
import { StockCard } from '../components/StockCard';
import { StockLogo } from '../components/StockLogo';
import { WatchlistButton, useWatchlist } from '../components/Watchlist';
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
import { getCompanyDisplayName } from '../utils/stockMetadata';

export function Dashboard({
  accountBalance = 0,
  stocks = [],
  portfolio = [],
  trades = [],
  onBuy,
  onSell,
  onNavigate,
  onSelectStock
}) {
  const { isWatched, toggle } = useWatchlist();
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Top Header: Dashboard */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2px' }}>
            <h1 className="heading-gradient-amber" style={{ fontSize: '1.625rem', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.2 }}>
              Dashboard
            </h1>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 9px',
              backgroundColor: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.6875rem',
              fontWeight: 800,
              color: 'var(--accent-orange)'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-orange)', boxShadow: '0 0 8px var(--accent-orange)' }} />
              DEMO MODE ACTIVE
            </span>
          </div>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Track your demo cash balance, investments, and profit or loss at a glance.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('market')}
        >
          <Plus size={15} /> Buy &amp; Sell Stocks
        </button>
      </div>

      {/* Primary Metrics Grid — Demo Cash positioned first directly below heading */}
      <div className="dashboard-metrics-grid">
        <StatCard
          label="Demo Cash"
          value={formatCurrency(accountBalance)}
          subtext="Available practice money to invest"
          icon={Wallet}
          accentColor="#22C55E"
          neonColor="green"
        />

        <StatCard
          label="Total Account Value"
          value={formatCurrency(netWorth)}
          subtext={`Demo Cash: ${formatCurrency(accountBalance)}`}
          icon={Activity}
          accentColor="#ffffff"
          neonColor="amber"
        />

        <StatCard
          label="Investments Value"
          value={formatCurrency(totalPortfolioValue)}
          subtext={`Total Paid: ${formatCurrency(totalCostBasis)}`}
          icon={Briefcase}
          accentColor="#60A5FA"
          neonColor="blue"
        />

        <StatCard
          label="Total Profit or Loss"
          value={formatSignedCurrency(totalPnl)}
          subtext={`Estimated: ${formatCurrency(totalUnrealizedPnl)} · Completed: ${formatCurrency(totalRealizedPnl)}`}
          badgeText={totalPnl > 0 ? 'Profit' : totalPnl < 0 ? 'Loss' : 'Break-even'}
          badgeType={totalPnl > 0 ? 'profit' : totalPnl < 0 ? 'loss' : 'neutral'}
          icon={TrendingUp}
          neonColor={totalPnl > 0 ? 'green' : totalPnl < 0 ? 'pink' : undefined}
        />
      </div>

      {/* Concise Performance Snapshot Banner */}
      <div className="card card-neon-purple" style={{
        padding: '12px 18px',
        background: 'linear-gradient(180deg, #12131C 0%, #0C0D14 100%)',
        border: '1px solid rgba(167, 139, 250, 0.35)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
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
              Performance Snapshot • {portfolio.length} {portfolio.length === 1 ? 'Company Owned' : 'Companies Owned'}
            </div>
            <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>
              Total Paid: {formatCurrency(totalCostBasis)} • Estimated Return:{' '}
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
            <h2 className="heading-gradient-blue" style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Featured Companies</h2>
            <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Popular companies ready for practice trading</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: '0.75rem', padding: '5px 12px', borderColor: 'rgba(59, 130, 246, 0.35)', color: '#60A5FA' }}
            onClick={() => onNavigate('market')}
          >
            Explore All ({stocks.length}) <ArrowUpRight size={13} />
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '14px'
        }}>
          {stocks.slice(0, 4).map((stock) => (
            <div key={stock.symbol} className="stock-card-shell">
              <div className="watchlist-star-anchor">
                <WatchlistButton symbol={stock.symbol} isWatched={isWatched(stock.symbol)} onToggle={toggle} />
              </div>
              <div
                onClick={() => onSelectStock && onSelectStock(stock)}
                style={{ cursor: onSelectStock ? 'pointer' : 'default', display: 'flex', flexDirection: 'column', flex: 1 }}
              >
                <StockCard
                  stock={stock}
                  ownedQuantity={ownedMap[stock.symbol] || 0}
                  onBuy={onBuy}
                  onSell={onSell}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Section: Active Holdings Summary & Recent Activity Summary */}
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Your Investments Summary */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h2 className="heading-gradient-amber" style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Your Investments</h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Companies you currently own</p>
            </div>
            {portfolio.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px', borderColor: 'rgba(245, 158, 11, 0.35)', color: 'var(--accent-orange)' }}
                onClick={() => onNavigate('portfolio')}
              >
                View Portfolio ({portfolio.length}) <ArrowUpRight size={13} />
              </button>
            )}
          </div>

          {portfolio.length === 0 ? (
            <EmptyState
              title="No investments yet"
              message="Companies you buy will appear here after your first practice trade."
              actionText="Browse Companies"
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
                const companyName = getCompanyDisplayName(item.symbol, item.companyName);

                return (
                  <div
                    key={item.symbol}
                    className="sf-navy-row-card"
                    onClick={() => onSelectStock && onSelectStock({ symbol: item.symbol, companyName, currentPrice: item.currentPrice })}
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      cursor: onSelectStock ? 'pointer' : 'default'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div className="tbl-logo-frame">
                        <StockLogo symbol={item.symbol} size={30} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="tbl-company-name" style={{ fontSize: '0.875rem' }}>
                            {companyName}
                          </span>
                          <span className="mono tbl-ticker">
                            {item.symbol}
                          </span>
                          <span className="mono tbl-qty" style={{ fontSize: '0.71875rem' }}>
                            · {item.quantity} share{item.quantity === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="mono" style={{ fontSize: '0.71875rem', color: '#94A3B8', marginTop: '2px' }}>
                          <span className="th-col-avg-price" style={{ fontWeight: 700 }}>Avg. Paid:</span>{' '}
                          <span className="tbl-cost-price">{formatCurrency(item.averageBuyPrice)}</span>
                          {' • '}
                          <span className="th-col-value" style={{ fontWeight: 700 }}>Value:</span>{' '}
                          <span className="tbl-value" style={{ fontSize: '0.71875rem' }}>{formatCurrency(item.currentValue)}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <span className={`badge ${isProfitable ? 'badge-profit' : isLoss ? 'badge-loss' : 'th-badge-neutral'}`}>
                          {formatSignedCurrency(pnl)}
                        </span>
                        <div style={{
                          fontSize: '0.6875rem',
                          color: isProfitable ? 'var(--profit-text)' : isLoss ? 'var(--loss-text)' : '#CBD5E1',
                          marginTop: '2px',
                          fontWeight: 700,
                          textAlign: 'right'
                        }}>
                          {formatPercent(pnlPct)}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          className="btn btn-buy"
                          style={{ padding: '5px 9px', fontSize: '0.71875rem' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onBuy({ symbol: item.symbol, companyName, currentPrice: item.currentPrice });
                          }}
                          title={`Buy more shares of ${companyName}`}
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-sell"
                          style={{ padding: '5px 9px', fontSize: '0.71875rem' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSell({ symbol: item.symbol, companyName, currentPrice: item.currentPrice, quantity: item.quantity });
                          }}
                          title={`Sell shares of ${companyName}`}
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
              <h2 className="heading-gradient-purple" style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Recent Activity</h2>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>Your latest buy and sell orders</p>
            </div>
            {trades.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px', borderColor: 'rgba(167, 139, 250, 0.35)', color: 'var(--accent-purple)' }}
                onClick={() => onNavigate('trades')}
              >
                View History ({trades.length}) <ArrowUpRight size={13} />
              </button>
            )}
          </div>

          {recentTrades.length === 0 ? (
            <EmptyState
              title="No trades yet"
              message="Your buy and sell orders will appear here."
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentTrades.map((trade) => {
                const isBuy = trade.type === 'BUY';
                const hasPnl = !isBuy && trade.profitLoss !== null && trade.profitLoss !== undefined;
                const pnl = trade.profitLoss || 0;
                const companyName = getCompanyDisplayName(trade.symbol, trade.companyName);

                return (
                  <div
                    key={trade.id}
                    className="sf-navy-row-card"
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div className="tbl-logo-frame">
                        <StockLogo symbol={trade.symbol} size={28} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                          <span className={`badge ${isBuy ? 'th-badge-buy-bright' : 'th-badge-sell-bright'}`}>
                            {isBuy ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
                            {trade.type}
                          </span>
                          <span className="tbl-company-name" style={{ fontSize: '0.84375rem' }}>
                            {companyName}
                          </span>
                          <span className="mono tbl-ticker">
                            {trade.symbol}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.71875rem', marginTop: '3px' }}>
                          <span className="mono tbl-qty" style={{ fontSize: '0.71875rem' }}>
                            {trade.quantity} share{trade.quantity === 1 ? '' : 's'}
                          </span>
                          <span className="tbl-date"> @ </span>
                          <span className={`mono ${isBuy ? 'tbl-cost-price' : 'tbl-stock-price'}`} style={{ fontSize: '0.71875rem' }}>
                            {formatCurrency(trade.price)}
                          </span>
                          <span className="tbl-date" style={{ fontSize: '0.71875rem' }}> · {formatDateTime(trade.timestamp)}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div className="mono tbl-value" style={{ fontSize: '0.84375rem' }}>
                        {formatCurrency(trade.totalAmount)}
                      </div>
                      {hasPnl ? (
                        <span className={`badge ${pnl > 0 ? 'badge-profit' : pnl < 0 ? 'badge-loss' : 'th-badge-neutral'}`} style={{ marginTop: '2px' }}>
                          {formatSignedCurrency(pnl)}
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.6875rem', color: '#94A3B8' }}>Completed</span>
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