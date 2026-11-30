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
  onLogoClick
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'market', label: 'Market', icon: LineChart },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
    { id: 'performance', label: 'Performance', icon: BarChart2 },
    { id: 'trades', label: 'Trade History', icon: History },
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
      zIndex: 100
    }}>
      <div style={{
        maxWidth: '1240px',
        margin: '0 auto',
        padding: '0 20px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px'
      }}>
        {/* Brand Logo & System Framing */}
        <div
          onClick={onLogoClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            userSelect: 'none',
            flexShrink: 0
          }}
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
          <div style={{ display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
              <span style={{
                fontWeight: 800,
                fontSize: '0.9375rem',
                letterSpacing: '-0.01em',
                color: '#ffffff',
                whiteSpace: 'nowrap'
              }}>
                Stock Trading Platform
              </span>
              <span className="mono" style={{
                fontSize: '0.5625rem',
                fontWeight: 800,
                padding: '2px 6px',
                borderRadius: '4px',
                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: 'var(--accent-orange)',
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
                PROTOTYPE V1.0
              </span>
            </div>
            <div style={{
              fontSize: '0.625rem',
              color: 'var(--text-tertiary)',
              fontWeight: 500,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap'
            }}>
              Simulated Stock Trading &amp; Portfolio Management
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links with Glowing Active Indicators */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 1 }} className="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 11px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8125rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--accent-orange)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(245, 158, 11, 0.38)' : '1px solid transparent',
                  boxShadow: isActive ? '0 0 14px rgba(245, 158, 11, 0.18)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.16s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={14} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Info: System Status + Simulation Indicator + Cash */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {/* System Online Badge with Neon Glow */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 9px',
            backgroundColor: 'rgba(34, 197, 94, 0.08)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.6875rem',
            fontWeight: 800,
            color: '#22C55E',
            letterSpacing: '0.03em',
            boxShadow: '0 0 10px rgba(34, 197, 94, 0.15)',
            whiteSpace: 'nowrap'
          }} className="status-badge-desktop hide-compact">
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#22C55E',
              boxShadow: '0 0 8px #22C55E'
            }} />
            SYSTEM ONLINE
          </div>

          {/* Simulation Badge */}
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
            whiteSpace: 'nowrap'
          }} className="status-badge-desktop hide-compact">
            SIMULATION MODE
          </div>

          {/* Available Cash Pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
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
              <span style={{ fontSize: '0.6875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Demo Cash:
              </span>
              <span className="mono" style={{ fontSize: '0.84375rem', fontWeight: 800, color: 'var(--profit-text)' }}>
                {accountBalance !== null ? formatCurrency(accountBalance) : '---'}
              </span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-nav-toggle"
            style={{
              display: 'none',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-main)',
              borderRadius: 'var(--radius-sm)',
              padding: '6px',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div style={{
          borderTop: '1px solid var(--border-main)',
          backgroundColor: '#0F1015',
          padding: '12px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--accent-orange)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid transparent',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 1060px) {
          .hide-compact {
            display: none !important;
          }
        }
        @media (max-width: 820px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: flex !important;
          }
          .status-badge-desktop {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
export default Navbar;