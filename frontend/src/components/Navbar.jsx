import React, { useState } from 'react';
import {
  TrendingUp,
  LayoutDashboard,
  LineChart,
  Briefcase,
  History,
  BarChart2,
  Wallet,
  Menu,
  X
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export function Navbar({
  activeTab = 'dashboard',
  onTabChange,
  accountBalance = 0,
  onLogoClick,
  systemStatus = 'operational'
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isOnline = systemStatus === 'operational';
  const isOffline = systemStatus === 'error';
  const statusLabel = isOnline ? 'SYSTEM ONLINE' : isOffline ? 'BACKEND OFFLINE' : 'CONNECTING...';
  const statusColor = isOnline ? '#22C55E' : isOffline ? '#EF4444' : '#F59E0B';
  const statusBg = isOnline ? 'rgba(34, 197, 94, 0.08)' : isOffline ? 'rgba(239, 68, 68, 0.08)' : 'rgba(245, 158, 11, 0.08)';
  const statusBorder = isOnline ? 'rgba(34, 197, 94, 0.3)' : isOffline ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)';
  const effectiveActiveTab = activeTab === 'stockdetail' ? 'market' : activeTab;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.4)', glow: 'rgba(245, 158, 11, 0.2)' },
    { id: 'market', label: 'Market', icon: LineChart, color: '#60A5FA', bg: 'rgba(59, 130, 246, 0.12)', border: 'rgba(59, 130, 246, 0.4)', glow: 'rgba(59, 130, 246, 0.2)' },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase, color: '#22C55E', bg: 'rgba(34, 197, 94, 0.12)', border: 'rgba(34, 197, 94, 0.4)', glow: 'rgba(34, 197, 94, 0.2)' },
    { id: 'performance', label: 'Performance', icon: BarChart2, color: '#A78BFA', bg: 'rgba(167, 139, 250, 0.12)', border: 'rgba(167, 139, 250, 0.4)', glow: 'rgba(167, 139, 250, 0.2)' },
    { id: 'trades', label: 'Trade History', icon: History, color: '#06B6D4', bg: 'rgba(6, 182, 212, 0.12)', border: 'rgba(6, 182, 212, 0.4)', glow: 'rgba(6, 182, 212, 0.2)' },
  ];

  const handleNav = (id) => {
    onTabChange(id);
    setMobileMenuOpen(false);
  };

  return (
    <header style={{
      backgroundColor: 'rgba(10, 11, 15, 0.94)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-main)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      width: '100%'
    }}>
      <div className="navbar-inner">
        {/* Zone 1: Brand Logo & Title + Prototype Badge */}
        <button
          type="button"
          className="navbar-brand"
          onClick={() => { setMobileMenuOpen(false); onLogoClick && onLogoClick(); }}
        >
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.38)',
            color: 'var(--accent-orange)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 14px rgba(245, 158, 11, 0.25)',
            flexShrink: 0
          }}>
            <TrendingUp size={18} strokeWidth={2.4} />
          </div>

          <div className="navbar-brand-text">
            <div className="navbar-brand-title-row">
              <span className="navbar-brand-title">
                Stock Trading Platform
              </span>
              <span className="mono navbar-prototype-badge hide-xs-brand">
                PROTOTYPE V1.0
              </span>
            </div>
            <div className="navbar-brand-subtitle hide-xs-brand">
              Practice Stock Trading &amp; Portfolio Tracker
            </div>
          </div>
        </button>

        {/* Zone 2: Desktop Navigation Links (Strictly separated from Brand) */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveActiveTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="nav-item-btn"
                onClick={() => handleNav(item.id)}
                style={{
                  '--nav-hover-bg': item.bg,
                  '--nav-hover-border': item.border,
                  '--nav-hover-glow': item.glow,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8125rem',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? item.color : '#CBD5E1',
                  backgroundColor: isActive ? item.bg : 'transparent',
                  border: isActive ? `1px solid ${item.border}` : '1px solid transparent',
                  boxShadow: isActive ? `0 0 14px ${item.glow}` : 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
              >
                <Icon size={14} color={item.color} strokeWidth={isActive ? 2.3 : 1.9} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: System Status + Demo Cash + Mobile Drawer Toggle */}
        <div className="navbar-right">
          {/* System Online Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 9px',
            backgroundColor: statusBg,
            border: `1px solid ${statusBorder}`,
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.6875rem',
            fontWeight: 800,
            color: statusColor,
            letterSpacing: '0.03em',
            boxShadow: `0 0 10px ${statusBg}`,
            whiteSpace: 'nowrap',
            flexShrink: 0
          }} className="hide-compact">
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: statusColor,
              boxShadow: `0 0 8px ${statusColor}`
            }} />
            {statusLabel}
          </div>

          {/* Demo Mode Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 9px',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.6875rem',
            fontWeight: 800,
            color: '#F59E0B',
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }} className="hide-compact">
            DEMO MODE
          </div>

          {/* Demo Cash Pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 11px',
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-sm)',
            boxShadow: 'var(--shadow-xs)',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}>
            <Wallet size={14} color="var(--profit-text)" />
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
              <span className="hide-xs-cash-label" style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Demo Cash:
              </span>
              <span className="mono" style={{ fontSize: '0.84375rem', fontWeight: 800, color: 'var(--profit-text)' }}>
                {accountBalance !== null ? formatCurrency(accountBalance) : '---'}
              </span>
            </div>
          </div>

          {/* Collapsible Navigation Menu Toggle (Laptops <= 1080px, Tablet & Mobile) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-nav-toggle"
            style={{
              display: 'none',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-main)',
              borderRadius: 'var(--radius-sm)',
              padding: '6px 8px',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Collapsible Navigation Drawer for <= 1080px */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '8px'
          }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = effectiveActiveTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="nav-item-btn"
                  onClick={() => handleNav(item.id)}
                  style={{
                    '--nav-hover-bg': item.bg,
                    '--nav-hover-border': item.border,
                    '--nav-hover-glow': item.glow,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 700 : 600,
                    color: isActive ? item.color : '#CBD5E1',
                    backgroundColor: isActive ? item.bg : 'rgba(255, 255, 255, 0.025)',
                    border: isActive ? `1px solid ${item.border}` : '1px solid rgba(255, 255, 255, 0.06)',
                    boxShadow: isActive ? `0 0 12px ${item.glow}` : 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <Icon size={16} color={item.color} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '10px',
            paddingTop: '10px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            flexWrap: 'wrap'
          }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '3px 9px', backgroundColor: statusBg, border: `1px solid ${statusBorder}`,
              borderRadius: 'var(--radius-sm)', fontSize: '0.6875rem', fontWeight: 800, color: statusColor
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: statusColor }} />
              {statusLabel}
            </span>
            <span style={{
              padding: '3px 9px', backgroundColor: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 'var(--radius-sm)', fontSize: '0.6875rem', fontWeight: 800, color: '#F59E0B'
            }}>
              DEMO MODE
            </span>
          </div>
        </div>
      )}

      <style>{`
        .navbar-inner {
          max-width: 1320px;
          width: 100%;
          margin: 0 auto;
          padding: 0 20px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
          flex: 0 0 auto;
          min-width: 0;
          max-width: 100%;
          background: transparent;
          border: none;
          padding: 0;
          text-align: left;
        }

        .navbar-brand-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .navbar-brand-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: nowrap;
          min-width: 0;
        }

        .navbar-brand-title {
          font-weight: 800;
          font-size: 0.9375rem;
          letter-spacing: -0.01em;
          color: #ffffff;
          white-space: nowrap;
        }

        .navbar-prototype-badge {
          font-size: 0.5625rem;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 4px;
          background-color: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.35);
          color: var(--accent-orange);
          letter-spacing: 0.04em;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .navbar-brand-subtitle {
          font-size: 0.625rem;
          color: var(--text-tertiary);
          font-weight: 500;
          letter-spacing: 0.02em;
          white-space: nowrap;
          margin-top: 1px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          flex: 0 1 auto;
          min-width: 0;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 0 0 auto;
        }

        .mobile-nav-drawer {
          border-top: 1px solid var(--border-main);
          background-color: #0F1015;
          padding: 12px 20px;
        }

        @media (max-width: 1320px) {
          .hide-compact {
            display: none !important;
          }
        }

        @media (max-width: 1080px) {
          .navbar-inner {
            gap: 16px;
          }
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: inline-flex !important;
          }
        }

        @media (max-width: 560px) {
          .navbar-inner {
            padding: 0 14px;
            gap: 10px;
          }
          .navbar-brand {
            flex: 1 1 auto;
            overflow: hidden;
          }
          .navbar-brand-title {
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: 0.875rem;
          }
          .hide-xs-brand {
            display: none !important;
          }
          .hide-xs-cash-label {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
export default Navbar;
