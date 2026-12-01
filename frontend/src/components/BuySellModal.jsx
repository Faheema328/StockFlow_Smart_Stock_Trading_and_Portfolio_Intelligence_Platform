import React, { useState, useEffect } from 'react';
import { X, ArrowDownLeft, ArrowUpRight, CheckCircle2, AlertCircle, Loader2, Info } from 'lucide-react';
import { StockLogo } from './StockLogo';
import { api } from '../services/api';
import { formatCurrency, formatSignedCurrency } from '../utils/formatters';
import { getStockMetadata, getCompanyDisplayName } from '../utils/stockMetadata';

export function BuySellModal({
  isOpen,
  onClose,
  initialMode = 'BUY',
  stock,
  ownedQuantity = 0,
  accountBalance = 0,
  onTradeSuccess,
  onNavigate
}) {
  const [mode, setMode] = useState(initialMode);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [confirmedTrade, setConfirmedTrade] = useState(null);

  useEffect(() => {
    if (isOpen) {
      // If user clicked sell on a stock they don't own, switch mode or respect initialMode
      const effectiveMode = (initialMode === 'SELL' && ownedQuantity === 0) ? 'BUY' : initialMode;
      setMode(effectiveMode);
      setQuantity(1);
      setErrorMessage(null);
      setConfirmedTrade(null);
      setLoading(false);
    }
  }, [isOpen, initialMode, stock, ownedQuantity]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, onClose]);

  if (!isOpen || !stock) return null;

  const meta = getStockMetadata(stock.symbol);
  const companyDisplayName = getCompanyDisplayName(stock.symbol, stock.companyName);
  const isBuy = mode === 'BUY';
  const currentPrice = stock.currentPrice || 0;
  const parsedQty = Number(quantity);
  const isWholePositiveInt = quantity !== '' && Number.isInteger(parsedQty) && parsedQty > 0;
  const numQuantity = isWholePositiveInt ? parsedQty : 0;
  const displayQtyCount = parsedQty > 0 && Number.isFinite(parsedQty) ? parsedQty : 0;
  const estimatedTotal = displayQtyCount * currentPrice;

  const handleQuantityChange = (val) => {
    setErrorMessage(null);
    if (typeof val === 'number') {
      let target = Math.max(1, Math.trunc(val));
      if (!isBuy && ownedQuantity > 0 && target > ownedQuantity) {
        target = ownedQuantity;
      }
      setQuantity(target);
      return;
    }

    const raw = String(val);
    if (raw === '') {
      setQuantity('');
      return;
    }

    // Preserve typed numeric input without silently truncating decimals like 1.5 -> 1
    setQuantity(raw);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (quantity === '' || Number.isNaN(parsedQty)) {
      setErrorMessage('Please enter a valid number of shares.');
      return;
    }
    if (!Number.isInteger(parsedQty)) {
      setErrorMessage('Quantity must be a whole number; fractional shares are not supported.');
      return;
    }
    if (parsedQty <= 0) {
      setErrorMessage('Please enter at least 1 share.');
      return;
    }
    if (isBuy && estimatedTotal > accountBalance) {
      setErrorMessage(`Not enough demo cash. Needed: ${formatCurrency(estimatedTotal)}, Available: ${formatCurrency(accountBalance)}.`);
      return;
    }
    if (!isBuy && ownedQuantity === 0) {
      setErrorMessage(`You don't own shares of ${companyDisplayName} yet. Buy shares before selling.`);
      return;
    }
    if (!isBuy && parsedQty > ownedQuantity) {
      setErrorMessage(`You only own ${ownedQuantity} shares of ${companyDisplayName} and cannot sell ${parsedQty}.`);
      return;
    }

    setLoading(true);
    try {
      let tradeResult;
      if (isBuy) {
        tradeResult = await api.buyStock(stock.symbol, numQuantity);
      } else {
        tradeResult = await api.sellStock(stock.symbol, numQuantity);
      }
      setConfirmedTrade({
        type: isBuy ? 'BUY' : 'SELL',
        qty: numQuantity,
        price: currentPrice,
        total: estimatedTotal,
        symbol: stock.symbol,
        companyName: companyDisplayName,
        profitLoss: tradeResult?.profitLoss ?? null
      });
      if (onTradeSuccess) onTradeSuccess();
    } catch (err) {
      setErrorMessage(err.message || 'Could not complete demo trade');
    } finally {
      setLoading(false);
    }
  };

  // ═══════════════════════════════════════════════
  // ORDER EXECUTED CONFIRMATION RECEIPT
  // ═══════════════════════════════════════════════
  if (confirmedTrade) {
    const { type, qty, price, total, symbol, companyName, profitLoss } = confirmedTrade;
    const isBuyConfirm = type === 'BUY';
    const hasPnl = !isBuyConfirm && profitLoss != null;

    return (
      <div
        style={{
          position: 'fixed', inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.88)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '16px',
          animation: 'fadeIn 0.18s ease-out'
        }}
        onClick={onClose}
      >
        <div
          style={{
            background: 'linear-gradient(180deg, #121319 0%, #0A0B0E 100%)',
            border: `1px solid ${isBuyConfirm ? 'rgba(34, 197, 94, 0.45)' : 'rgba(239, 68, 68, 0.45)'}`,
            borderRadius: 'var(--radius-xl)',
            boxShadow: `0 24px 52px rgba(0,0,0,0.9), 0 0 32px ${isBuyConfirm ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)'}`,
            width: '100%', maxWidth: '440px', padding: '34px 30px',
            textAlign: 'center',
            position: 'relative'
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* Status Icon */}
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            backgroundColor: isBuyConfirm ? 'rgba(34, 197, 94, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            border: `1px solid ${isBuyConfirm ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: `0 0 20px ${isBuyConfirm ? 'rgba(34, 197, 94, 0.25)' : 'rgba(239, 68, 68, 0.25)'}`
          }}>
            <CheckCircle2 size={34} color={isBuyConfirm ? '#22C55E' : '#EF4444'} />
          </div>

          {/* Title */}
          <div style={{
            fontSize: '0.6875rem', fontWeight: 900, letterSpacing: '0.12em',
            color: isBuyConfirm ? '#22C55E' : '#EF4444', textTransform: 'uppercase', marginBottom: '6px'
          }}>
            ✓ DEMO ORDER COMPLETED
          </div>
          <h2 style={{ fontSize: '1.625rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em', marginBottom: '22px' }}>
            {isBuyConfirm ? 'Purchase Complete' : 'Sale Complete'}
          </h2>

          {/* Order Summary */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-md)',
            padding: '18px 20px',
            marginBottom: '24px',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <StockLogo symbol={symbol} size={38} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                    {companyName}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    <span className="mono">{symbol}</span> · {qty} {qty === 1 ? 'share' : 'shares'} × {formatCurrency(price)}
                  </div>
                </div>
              </div>
              <span className={`badge ${isBuyConfirm ? 'badge-buy' : 'badge-sell'}`}>
                {type}
              </span>
            </div>

            <div style={{ borderTop: '1px dashed var(--border-main)', paddingTop: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Total {isBuyConfirm ? 'Paid' : 'Received'}
                </span>
                <span className="mono" style={{ fontSize: '1.375rem', fontWeight: 900, color: isBuyConfirm ? '#22C55E' : '#F59E0B' }}>
                  {formatCurrency(total)}
                </span>
              </div>

              {hasPnl && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Profit / Loss from Completed Trade</span>
                  <span className="mono" style={{
                    fontSize: '1rem', fontWeight: 800,
                    color: profitLoss > 0 ? '#22C55E' : profitLoss < 0 ? '#EF4444' : 'var(--text-secondary)'
                  }}>
                    {formatSignedCurrency(profitLoss)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button
              id="continue-trading-btn"
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              style={{ fontWeight: 700, padding: '12px' }}
            >
              Continue Trading
            </button>
            <button
              id="view-portfolio-btn"
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                if (onNavigate) {
                  onNavigate('portfolio');
                }
              }}
              style={{ fontWeight: 800, padding: '12px' }}
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════
  // TRADE FORM MODAL
  // ═══════════════════════════════════════════════
  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: '16px',
        animation: 'fadeIn 0.18s ease-out'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: '100%', maxWidth: '440px', padding: '26px',
          boxShadow: '0 24px 56px rgba(0, 0, 0, 0.85), 0 0 24px rgba(245, 158, 11, 0.12)',
          position: 'relative',
          border: isBuy ? '1px solid rgba(34, 197, 94, 0.35)' : '1px solid rgba(239, 68, 68, 0.35)'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <StockLogo symbol={stock.symbol} size={42} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: '1.0625rem', color: '#ffffff', lineHeight: 1.25 }}>
                {companyDisplayName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {stock.symbol} · {meta.exchange}
                </span>
                <span style={{
                  fontSize: '0.6875rem',
                  padding: '1px 6px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: meta.region === 'India' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                  color: meta.region === 'India' ? '#F59E0B' : '#60A5FA',
                  fontWeight: 700
                }}>
                  {meta.flag} {meta.region === 'Global' ? 'International' : meta.region}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: 'none', background: 'transparent', color: 'var(--text-tertiary)',
              cursor: 'pointer', padding: '4px', borderRadius: 'var(--radius-xs)',
              display: 'flex', alignItems: 'center'
            }}
            title="Close"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Mode Toggle */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            backgroundColor: 'rgba(255,255,255,0.03)', padding: '4px',
            borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-main)',
            gap: '6px', marginBottom: '16px'
          }}>
            {['BUY', 'SELL'].map(m => {
              const active = mode === m;
              const isBuyBtn = m === 'BUY';
              const sellDisabled = !isBuyBtn && ownedQuantity === 0;

              return (
                <button
                  key={m}
                  type="button"
                  disabled={sellDisabled}
                  onClick={() => {
                    if (!sellDisabled) {
                      setMode(m);
                      setErrorMessage(null);
                      if (m === 'SELL' && ownedQuantity > 0 && numQuantity > ownedQuantity) {
                        setQuantity(ownedQuantity);
                      }
                    }
                  }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    padding: '9px 14px', borderRadius: 'var(--radius-xs)',
                    fontSize: '0.8125rem', fontWeight: 800,
                    cursor: sellDisabled ? 'not-allowed' : 'pointer',
                    opacity: sellDisabled ? 0.45 : 1,
                    border: active ? `1px solid ${isBuyBtn ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)'}` : '1px solid transparent',
                    backgroundColor: active ? (isBuyBtn ? 'rgba(34,197,94,0.16)' : 'rgba(239,68,68,0.16)') : 'transparent',
                    color: active ? (isBuyBtn ? '#22C55E' : '#EF4444') : 'var(--text-secondary)',
                    boxShadow: active ? `0 0 12px ${isBuyBtn ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}` : 'none',
                    transition: 'all 0.16s ease'
                  }}
                  title={sellDisabled ? "You don't own this stock yet." : undefined}
                >
                  {isBuyBtn ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                  {m}
                </button>
              );
            })}
          </div>

          {/* Not Owned notice when in Sell tab attempt */}
          {!isBuy && ownedQuantity === 0 && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 12px',
              backgroundColor: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 'var(--radius-sm)', color: '#F59E0B', fontSize: '0.78125rem', marginBottom: '16px'
            }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>You don't own this stock yet.</strong>
                <div>Buy shares before placing a sell order.</div>
              </div>
            </div>
          )}

          {/* Price & Balance Row */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 16px', backgroundColor: 'rgba(255,255,255,0.025)',
            borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-main)', marginBottom: '18px'
          }}>
            <div>
              <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                Demo Stock Price
              </span>
              <div className="mono" style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
                {formatCurrency(currentPrice)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
                {isBuy ? 'Available Demo Cash' : 'Shares You Own'}
              </span>
              <div className="mono" style={{ fontSize: '1rem', fontWeight: 800, color: isBuy ? 'var(--profit-text)' : '#ffffff', marginTop: '2px' }}>
                {isBuy ? formatCurrency(accountBalance) : `${ownedQuantity} Shares`}
              </div>
            </div>
          </div>

          {/* Quantity Controls */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label htmlFor="order-quantity" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Number of Shares
              </label>
              {!isBuy && ownedQuantity > 0 && (
                <button
                  type="button"
                  onClick={() => setQuantity(ownedQuantity)}
                  style={{
                    background: 'transparent', border: 'none', color: '#60A5FA',
                    fontSize: '0.6875rem', fontWeight: 700, cursor: 'pointer', padding: 0
                  }}
                >
                  Sell All ({ownedQuantity})
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '42px', padding: 0, fontSize: '1.125rem', fontWeight: 700 }}
                disabled={numQuantity <= 1 || loading}
                onClick={() => handleQuantityChange(Math.max(1, numQuantity - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <input
                id="order-quantity"
                type="number"
                min="1"
                max={!isBuy ? ownedQuantity || 1 : undefined}
                step="1"
                value={quantity}
                onChange={e => handleQuantityChange(e.target.value)}
                className="mono"
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                  border: isBuy ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  fontSize: '1.0625rem', fontWeight: 800, textAlign: 'center', outline: 'none', color: '#ffffff'
                }}
              />
              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '42px', padding: 0, fontSize: '1.125rem', fontWeight: 700 }}
                disabled={(!isBuy && ownedQuantity > 0 && numQuantity >= ownedQuantity) || loading}
                onClick={() => handleQuantityChange(numQuantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Estimated Total */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 0', borderTop: '1px dashed var(--border-main)', borderBottom: '1px dashed var(--border-main)', marginBottom: '18px'
          }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Estimated Total</span>
            <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 800, color: isBuy ? '#22C55E' : '#EF4444' }}>
              {formatCurrency(estimatedTotal)}
            </span>
          </div>

          {/* Validation Error Message */}
          {errorMessage && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 12px',
              backgroundColor: 'var(--loss-bg)', border: '1px solid var(--loss-border)',
              borderRadius: 'var(--radius-sm)', color: 'var(--loss-text)', fontSize: '0.78125rem', marginBottom: '16px'
            }}>
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button
              id="confirm-trade-btn"
              type="submit"
              disabled={loading || (!isBuy && ownedQuantity === 0)}
              className={`btn ${isBuy ? 'btn-buy' : 'btn-sell'}`}
              style={{
                width: '100%', fontWeight: 800, fontSize: '0.875rem', padding: '11px 16px',
                opacity: (!isBuy && ownedQuantity === 0) ? 0.5 : 1
              }}
            >
              {loading ? (
                <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</>
              ) : isBuy
                ? `Buy ${numQuantity} ${numQuantity === 1 ? 'Share' : 'Shares'}`
                : `Sell ${numQuantity} ${numQuantity === 1 ? 'Share' : 'Shares'}`}
            </button>
          </div>
        </form>
      </div>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} } @keyframes fadeIn { from{opacity:0} to{opacity:1} }`}</style>
    </div>
  );
}

export default BuySellModal;