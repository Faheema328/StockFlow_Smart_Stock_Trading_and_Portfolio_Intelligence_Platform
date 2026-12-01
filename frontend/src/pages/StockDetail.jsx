import React from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, Plus, BarChart3, Package, DollarSign } from 'lucide-react';
import { StockLogo } from '../components/StockLogo';
import { WatchlistButton, useWatchlist } from '../components/Watchlist';
import { formatCurrency, formatSignedCurrency, formatPercent, formatDateTime } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

// Generate deterministic simulated sparkline-style price bars from the fixed price
function generateSimBars(basePrice, symbol) {
  const seed = (symbol || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const bars = [];
  let last = basePrice;
  for (let i = 0; i < 20; i++) {
    const noise = (((seed * (i + 7) * 1013) % 200) - 100) / 100;
    const change = last * 0.012 * noise;
    last = Math.max(last * 0.85, last + change);
    bars.push(last);
  }
  const min = Math.min(...bars);
  const max = Math.max(...bars);
  const range = max - min || 1;
  return bars.map(b => ((b - min) / range) * 80 + 10);
}

export function StockDetail({ stock, holding, relatedTrades = [], onBuy, onSell, onBack }) {
  const { isWatched, toggle } = useWatchlist();

  if (!stock) return null;

  const meta = getStockMetadata(stock.symbol);
  const companyName = getCompanyDisplayName(stock.symbol, stock.companyName);
  const isOwned = holding && holding.quantity > 0;
  const ownedQty = holding ? holding.quantity : 0;
  const avgBuyPrice = holding ? holding.averageBuyPrice : 0;
  const positionValue = holding ? holding.currentValue : 0;
  const unrealizedPnl = holding ? (holding.unrealizedProfitLoss || 0) : 0;
  const unrealizedPct = avgBuyPrice > 0 ? ((stock.currentPrice - avgBuyPrice) / avgBuyPrice) * 100 : 0;

  const bars = generateSimBars(stock.currentPrice, stock.symbol);
  const lastBar = bars[bars.length - 1];
  const firstBar = bars[0];
  const isUp = lastBar >= firstBar;

  const svgWidth = 260;
  const svgHeight = 64;
  const points = bars.map((b, i) => {
    const x = (i / (bars.length - 1)) * svgWidth;
    const y = svgHeight - (b / 100) * svgHeight;
    return `${x},${y}`;
  }).join(' ');
  const areaPoints = `0,${svgHeight} ${points} ${svgWidth},${svgHeight}`;
  const lineColor = isUp ? '#22C55E' : '#EF4444';

  const stockTrades = relatedTrades.filter(t => t.symbol === stock.symbol).slice(0, 8);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Back Navigation & Watchlist Quick Control */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          id="stock-detail-back-btn"
          type="button"
          onClick={onBack}
          className="btn btn-secondary"
          style={{ fontSize: '0.8125rem', gap: '6px' }}
        >
          <ArrowLeft size={14} /> Back to Companies
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Watchlist:</span>
          <WatchlistButton symbol={stock.symbol} isWatched={isWatched(stock.symbol)} onToggle={toggle} />
        </div>
      </div>

      {/* Main Stock Hero */}
      <div style={{
        background: 'linear-gradient(180deg, #121319 0%, #0A0B0E 100%)',
        border: '1px solid rgba(245, 158, 11, 0.35)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 12px 32px rgba(0,0,0,0.8), 0 0 20px rgba(245, 158, 11, 0.12)'
      }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '320px', height: '100%',
          background: 'radial-gradient(ellipse at right top, rgba(245, 158, 11, 0.08) 0%, transparent 65%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start', position: 'relative' }}>
          {/* Left: Identity, Region, Category & Price */}
          <div style={{ flex: '1 1 300px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <StockLogo symbol={stock.symbol} size={50} />
              <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', margin: 0, lineHeight: 1.2 }}>
                  {companyName}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                  <span className="mono" style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {stock.symbol} · {meta.exchange}
                  </span>
                  {/* Region badge */}
                  <span style={{
                    padding: '3px 9px',
                    backgroundColor: meta.region === 'India' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    border: meta.region === 'India' ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid rgba(59, 130, 246, 0.35)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.6875rem', fontWeight: 800,
                    color: meta.region === 'India' ? '#F59E0B' : '#60A5FA',
                    letterSpacing: '0.04em'
                  }}>
                    {meta.flag} {meta.country} ({meta.region === 'Global' ? 'International' : meta.region})
                  </span>
                  <span style={{
                    padding: '3px 8px',
                    backgroundColor: 'rgba(6, 182, 212, 0.08)',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.625rem', fontWeight: 800, color: '#06B6D4',
                    letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}>
                    DEMO STOCK
                  </span>
                </div>
                <div style={{ fontSize: '0.78125rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                  Industry: {meta.category}
                </div>
              </div>
            </div>

            {/* Price Display */}
            <div style={{ marginBottom: '8px' }}>
              <div className="mono" style={{ fontSize: '2.75rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.04em', lineHeight: 1 }}>
                {formatCurrency(stock.currentPrice)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: 'var(--radius-full)',
                  backgroundColor: isUp ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  border: `1px solid ${isUp ? 'rgba(34, 197, 94, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`,
                  color: isUp ? '#22C55E' : '#EF4444',
                  fontSize: '0.78125rem', fontWeight: 800,
                  display: 'flex', alignItems: 'center', gap: '4px',
                  boxShadow: isUp ? '0 0 8px rgba(34,197,94,0.2)' : '0 0 8px rgba(239,68,68,0.2)'
                }}>
                  {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  DEMO STOCK PRICE
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                  Practice price · No real money at risk
                </span>
              </div>
            </div>

            {/* CTA Buttons: Neon Green Buy & Neon Red Sell */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '22px', flexWrap: 'wrap' }}>
              <button
                id="stock-detail-buy-btn"
                type="button"
                className="btn btn-buy"
                style={{ padding: '12px 28px', fontSize: '0.9375rem', fontWeight: 800 }}
                onClick={() => onBuy(stock)}
              >
                <Plus size={16} /> Buy Shares
              </button>
              <button
                id="stock-detail-sell-btn"
                type="button"
                className="btn btn-sell"
                style={{
                  padding: '12px 28px', fontSize: '0.9375rem', fontWeight: 800,
                  opacity: isOwned ? 1 : 0.5,
                  cursor: isOwned ? 'pointer' : 'not-allowed'
                }}
                disabled={!isOwned}
                onClick={() => isOwned && onSell({ ...stock, quantity: ownedQty })}
                title={!isOwned ? `You don't own shares of ${companyName} yet. Buy shares first to sell.` : `Sell shares of ${companyName}`}
              >
                <Minus size={16} /> Sell Shares
              </button>
            </div>
          </div>

          {/* Right: Simulated Sparkline Chart */}
          <div style={{ minWidth: '260px' }}>
            <div style={{ fontSize: '0.625rem', color: 'var(--text-tertiary)', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px', textAlign: 'right' }}>
              SAMPLE PRICE TREND (DEMO ONLY)
            </div>
            <svg width={svgWidth} height={svgHeight} style={{ display: 'block' }}>
              <defs>
                <linearGradient id={`area-grad-${stock.symbol}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={lineColor} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={areaPoints} fill={`url(#area-grad-${stock.symbol})`} />
              <polyline points={points} fill="none" stroke={lineColor} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>
              <span>Demo price trend</span>
              <span>For practice visualization only</span>
            </div>
          </div>
        </div>
      </div>

      {/* Position Details (when owned) */}
      {isOwned ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px'
        }}>
          {[
            { label: 'Shares Owned', value: `${ownedQty} Shares`, icon: Package, color: '#ffffff', neon: 'card-neon-amber' },
            { label: 'Avg. Purchase Price', value: formatCurrency(avgBuyPrice), icon: DollarSign, color: '#60A5FA', neon: 'card-neon-blue' },
            { label: 'Current Value', value: formatCurrency(positionValue), icon: BarChart3, color: 'var(--accent-orange)', neon: 'card-neon-amber' },
            { label: 'Current Estimated Profit / Loss', value: formatSignedCurrency(unrealizedPnl), sub: formatPercent(unrealizedPct), icon: unrealizedPnl >= 0 ? TrendingUp : TrendingDown, color: unrealizedPnl > 0 ? '#22C55E' : unrealizedPnl < 0 ? '#EF4444' : 'var(--text-secondary)', neon: unrealizedPnl >= 0 ? 'card-neon-green' : 'card-neon-pink' },
          ].map(({ label, value, sub, icon: Icon, color, neon }) => (
            <div key={label} className={`card card-interactive ${neon}`} style={{
              padding: '16px 18px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                <Icon size={14} color={color} />
              </div>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 800, color }}>{value}</div>
              {sub && <div style={{ fontSize: '0.6875rem', color, fontWeight: 700, marginTop: '2px' }}>{sub}</div>}
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          padding: '20px 24px',
          background: 'linear-gradient(180deg, #111218 0%, #0C0D10 100%)',
          border: '1px solid rgba(245, 158, 11, 0.25)',
          borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.5)'
        }}>
          <div>
            <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff' }}>
              You don't own {companyName} ({stock.symbol}) yet
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Place a demo buy order to add shares of {companyName} to your portfolio.
            </div>
          </div>
          <button type="button" className="btn btn-buy" onClick={() => onBuy(stock)}>
            <Plus size={14} /> Buy Shares
          </button>
        </div>
      )}

      {/* Stock-specific Trade History */}
      {stockTrades.length > 0 && (
        <div>
          <div style={{ marginBottom: '14px' }}>
            <h2 className="heading-gradient-blue" style={{ fontSize: '1.0625rem', fontWeight: 700 }}>
              Your Orders for {companyName} ({stock.symbol})
            </h2>
            <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Past buy and sell orders you placed for this company
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {stockTrades.map(trade => {
              const isBuy = trade.type === 'BUY';
              const hasPnl = !isBuy && trade.profitLoss != null;
              const pnl = trade.profitLoss || 0;
              return (
                <div key={trade.id} className="sf-navy-row-card" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
                  padding: '12px 18px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`badge ${isBuy ? 'th-badge-buy-bright' : 'th-badge-sell-bright'}`}>{trade.type}</span>
                    <div>
                      <div className="mono" style={{ fontSize: '0.84375rem' }}>
                        <span className="tbl-qty">{trade.quantity} share{trade.quantity === 1 ? '' : 's'}</span>
                        <span className="tbl-date"> @ </span>
                        <span className={isBuy ? 'tbl-cost-price' : 'tbl-stock-price'}>{formatCurrency(trade.price)}</span>
                      </div>
                      <div className="tbl-date th-col-date" style={{ fontSize: '0.71875rem', marginTop: '2px' }}>
                        {formatDateTime(trade.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="mono tbl-value" style={{ fontSize: '0.875rem' }}>
                      {formatCurrency(trade.totalAmount)}
                    </div>
                    {hasPnl && (
                      <div className={`badge ${pnl > 0 ? 'badge-profit' : pnl < 0 ? 'badge-loss' : 'th-badge-neutral'}`} style={{ marginTop: '2px' }}>
                        {formatSignedCurrency(pnl)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default StockDetail;