import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, PieChart, Activity, ShoppingCart, ArrowRight, CheckCircle2, Layers, DollarSign, Sparkles, Cpu, Server, Database, ShieldCheck, Terminal as TermIcon, Code2 } from 'lucide-react';
import { StockLogo } from '../components/StockLogo';
import { formatCurrency } from '../utils/formatters';

const sampleStocks = [
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3500.00, change: '+1.8%', up: true },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 12500.00, change: '+3.4%', up: true },
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2500.00, change: '+1.2%', up: true },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 18500.00, change: '+1.6%', up: true },
  { symbol: 'INFOSYS', name: 'Infosys Ltd.', price: 1500.00, change: '+0.9%', up: true },
  { symbol: 'MSFT', name: 'Microsoft Corporation', price: 34500.00, change: '+2.1%', up: true },
];

const TERMINAL_LINES = [
  { delay: 0,    prefix: '$',      text: 'stockflow init --mode simulation',                      color: '#F59E0B' },
  { delay: 400,  prefix: '●',      text: 'Core Java 21 / Spring Boot trading engine initialized', color: '#22C55E' },
  { delay: 800,  prefix: '●',      text: 'In-memory simulated market connected (H2 Database)',    color: '#3B82F6' },
  { delay: 1200, prefix: '●',      text: '60 simulated equities loaded (30 Indian + 30 Global)',  color: '#22C55E' },
  { delay: 1600, prefix: '●',      text: 'Portfolio valuation & weighted avg cost basis ready',    color: '#A78BFA' },
  { delay: 2000, prefix: '→',      text: '₹50,000.00 demo capital allocated',                      color: '#EC4899' },
  { delay: 2400, prefix: 'ready',  text: 'StockFlow simulated terminal LIVE — 27 tests passing',  color: '#F59E0B' },
];

function Terminal() {
  const [visibleLines, setVisibleLines] = useState([]);
  const listRef = useRef(null);

  useEffect(() => {
    const timers = TERMINAL_LINES.map((line, i) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
      }, line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [visibleLines]);

  return (
    <div style={{
      backgroundColor: '#07080B',
      border: '1px solid rgba(245, 158, 11, 0.25)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.8125rem',
      boxShadow: '0 12px 28px rgba(0,0,0,0.8), 0 0 16px rgba(245, 158, 11, 0.12)'
    }}>
      {/* Terminal Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '10px 16px',
        backgroundColor: '#0D0E14',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#22C55E' }} />
        <span style={{ marginLeft: '8px', fontSize: '0.6875rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
          stockflow — simulation@terminal
        </span>
      </div>

      {/* Terminal Body */}
      <div ref={listRef} style={{ padding: '16px', minHeight: '170px', maxHeight: '200px', overflowY: 'auto' }}>
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={i}
            style={{
              display: 'flex', gap: '10px', marginBottom: '6px',
              opacity: visibleLines.includes(i) ? 1 : 0,
              transform: visibleLines.includes(i) ? 'translateY(0)' : 'translateY(4px)',
              transition: 'opacity 0.25s ease, transform 0.25s ease'
            }}
          >
            <span style={{ color: line.color, fontWeight: 700, minWidth: '40px', flexShrink: 0 }}>{line.prefix}</span>
            <span style={{ color: '#E2E8F0' }}>{line.text}</span>
          </div>
        ))}
        {visibleLines.length === TERMINAL_LINES.length && (
          <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
            <span style={{ color: '#F59E0B' }}>$</span>
            <span style={{ color: '#E2E8F0' }}>ready for orders<span style={{ animation: 'blink 1.1s step-end infinite', color: '#F59E0B' }}>_</span></span>
          </div>
        )}
      </div>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </div>
  );
}

const STEPS = [
  {
    icon: TrendingUp,
    step: '01',
    title: 'Explore',
    color: '#3B82F6',
    colorBg: 'rgba(59, 130, 246, 0.12)',
    colorBdr: 'rgba(59, 130, 246, 0.35)',
    glow: '0 0 16px rgba(59, 130, 246, 0.25)',
    desc: 'Browse 60 simulated equities (30 top Indian leaders and 30 Global megacaps). Filter by region and star favorites to your personal watchlist.'
  },
  {
    icon: ShoppingCart,
    step: '02',
    title: 'Trade',
    color: '#22C55E',
    colorBg: 'rgba(34, 197, 94, 0.12)',
    colorBdr: 'rgba(34, 197, 94, 0.35)',
    glow: '0 0 16px rgba(34, 197, 94, 0.25)',
    desc: 'Execute instant buy and sell orders with ₹50,000 demo capital. Experience transactional trade receipts in real time.'
  },
  {
    icon: PieChart,
    step: '03',
    title: 'Track',
    color: '#F59E0B',
    colorBg: 'rgba(245, 158, 11, 0.12)',
    colorBdr: 'rgba(245, 158, 11, 0.35)',
    glow: '0 0 16px rgba(245, 158, 11, 0.25)',
    desc: 'Monitor active holdings, weighted average cost basis, portfolio valuation, and unrealized profit & loss.'
  },
  {
    icon: Activity,
    step: '04',
    title: 'Analyze',
    color: '#A78BFA',
    colorBg: 'rgba(167, 139, 250, 0.12)',
    colorBdr: 'rgba(167, 139, 250, 0.35)',
    glow: '0 0 16px rgba(167, 139, 250, 0.25)',
    desc: 'Examine realized gains/losses from completed sales, asset allocation distribution, and complete trade audit trail.'
  },
];

export function LandingPage({
  onEnterDashboard,
  onExploreMarket,
  accountBalance,
  portfolio = [],
  trades = [],
  stocks = [],
  systemStatus = 'checking'
}) {
  const currentCash = accountBalance !== null ? accountBalance : 50000;
  const portfolioVal = portfolio.reduce((a, i) => a + (i.currentValue || 0), 0);
  const totalNetWorth = currentCash + portfolioVal;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px', paddingBottom: '40px' }}>

      {/* ═══ SYSTEM HERO FIRST VIEWPORT ═══ */}
      <div style={{ textAlign: 'center', paddingTop: '20px' }}>
        {/* System Identifier Badges */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '5px 14px',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.71875rem', fontWeight: 800, letterSpacing: '0.06em',
            color: 'var(--accent-orange)', textTransform: 'uppercase'
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              backgroundColor: '#22C55E',
              boxShadow: '0 0 8px #22C55E'
            }} />
            Stock Trading Platform
          </span>

          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 10px',
            backgroundColor: 'rgba(6, 182, 212, 0.08)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.04em',
            color: '#06B6D4'
          }}>
            PROTOTYPE V1.0
          </span>
        </div>

        {/* Main Heading */}
        <h1 style={{
          fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.18,
          marginBottom: '18px',
          color: '#ffffff',
          maxWidth: '960px',
          margin: '0 auto 18px auto'
        }}>
          Stock Trading Platform –{' '}
          <span style={{
            background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #38BDF8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline'
          }}>
            Financial Portfolio Simulation Application
          </span>
        </h1>

        {/* Short Supporting Line */}
        <p style={{
          fontSize: '1.0625rem',
          color: 'var(--text-secondary)',
          maxWidth: '680px',
          margin: '0 auto 28px auto',
          lineHeight: 1.6
        }}>
          Explore Indian and global equities, place simulated trades, manage positions, and analyze portfolio performance — with ₹50,000 demo capital.
        </p>

        {/* Visually Prominent Live System Stat Callouts */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '32px',
          padding: '10px 22px',
          backgroundColor: '#0F1015',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 'var(--radius-md)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6)'
        }}>
          {/* ₹50,000 Demo Cash */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%',
              backgroundColor: '#22C55E',
              boxShadow: '0 0 10px #22C55E'
            }} />
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#9CA3AF' }}>Starting Capital:</span>
            <span className="mono" style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#22C55E', textShadow: '0 0 10px rgba(34,197,94,0.35)' }}>
              {formatCurrency(currentCash)} Demo Cash
            </span>
          </div>

          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>

          {/* 60 Equities (30 Indian + 30 Global) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%',
              backgroundColor: '#3B82F6',
              boxShadow: '0 0 10px #3B82F6'
            }} />
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#9CA3AF' }}>Universe:</span>
            <span className="mono" style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#60A5FA' }}>
              60 Equities (30 India · 30 Global)
            </span>
          </div>

          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>

          {/* Simulation Mode */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%',
              backgroundColor: '#A78BFA',
              boxShadow: '0 0 10px #A78BFA'
            }} />
            <span style={{
              fontSize: '0.8125rem', fontWeight: 800,
              color: '#C084FC', letterSpacing: '0.04em'
            }}>
              Simulated Trading
            </span>
          </div>
        </div>

        {/* Primary & Secondary Action CTAs */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
          <button
            id="enter-dashboard-btn"
            className="btn btn-primary"
            style={{ padding: '14px 36px', fontSize: '1rem', fontWeight: 800, borderRadius: 'var(--radius-md)' }}
            onClick={onEnterDashboard}
          >
            Open Trading Terminal <ArrowRight size={18} />
          </button>
          <button
            id="explore-market-btn"
            className="btn btn-secondary"
            style={{ padding: '14px 28px', fontSize: '1rem', fontWeight: 600, borderRadius: 'var(--radius-md)' }}
            onClick={onExploreMarket || onEnterDashboard}
          >
            Explore 60 Equities
          </button>
        </div>

        {/* ═══ 3D PERSPECTIVE FINANCIAL VISUALIZATION ═══ */}
        <div style={{
          maxWidth: '920px',
          margin: '0 auto',
          perspective: '1200px',
          padding: '10px 0'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(20, 22, 30, 0.9) 0%, rgba(10, 11, 15, 0.95) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.28)',
            borderRadius: 'var(--radius-xl)',
            padding: '24px',
            boxShadow: '0 24px 48px -8px rgba(0, 0, 0, 0.9), 0 0 28px rgba(245, 158, 11, 0.12)',
            transform: 'rotateX(4deg) translateY(0)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top Bar */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              paddingBottom: '16px', borderBottom: '1px solid var(--border-main)',
              marginBottom: '20px', flexWrap: 'wrap', gap: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-orange)'
                }}>
                  <TrendingUp size={16} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#ffffff' }}>Active Simulated Terminal</div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>60 Equities · Fixed Simulated Pricing Engine</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-purple">
                  Net Worth: {formatCurrency(totalNetWorth)}
                </span>
                <span className="badge badge-buy">
                  Cash: {formatCurrency(currentCash)}
                </span>
              </div>
            </div>

            {/* 3D Floating Stock Cards Grid with Logos */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              {sampleStocks.map((s, idx) => {
                const colors = [
                  { bdr: 'rgba(245, 158, 11, 0.35)', glow: 'rgba(245, 158, 11, 0.12)', tagColor: '#F59E0B' },
                  { bdr: 'rgba(59, 130, 246, 0.35)', glow: 'rgba(59, 130, 246, 0.12)', tagColor: '#60A5FA' },
                  { bdr: 'rgba(167, 139, 250, 0.35)', glow: 'rgba(167, 139, 250, 0.12)', tagColor: '#A78BFA' },
                  { bdr: 'rgba(34, 197, 94, 0.35)', glow: 'rgba(34, 197, 94, 0.12)', tagColor: '#22C55E' },
                  { bdr: 'rgba(236, 72, 153, 0.35)', glow: 'rgba(236, 72, 153, 0.12)', tagColor: '#EC4899' },
                  { bdr: 'rgba(6, 182, 212, 0.35)', glow: 'rgba(6, 182, 212, 0.12)', tagColor: '#06B6D4' },
                ][idx % 6];

                return (
                  <div
                    key={s.symbol}
                    className="preview-stock-card"
                    style={{
                      background: 'linear-gradient(180deg, #14161E 0%, #0D0E14 100%)',
                      border: `1px solid ${colors.bdr}`,
                      borderRadius: 'var(--radius-sm)',
                      padding: '12px',
                      textAlign: 'left',
                      boxShadow: `0 4px 12px rgba(0,0,0,0.5), 0 0 10px ${colors.glow}`,
                      transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, border-color 0.22s ease',
                      cursor: 'default'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)';
                      e.currentTarget.style.borderColor = colors.tagColor;
                      e.currentTarget.style.boxShadow = `0 8px 20px rgba(0,0,0,0.7), 0 0 16px ${colors.glow}`;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0) scale(1)';
                      e.currentTarget.style.borderColor = colors.bdr;
                      e.currentTarget.style.boxShadow = `0 4px 12px rgba(0,0,0,0.5), 0 0 10px ${colors.glow}`;
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <StockLogo symbol={s.symbol} size={24} />
                      <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: colors.tagColor }}>
                        {s.change}
                      </span>
                    </div>
                    <div className="mono" style={{ fontSize: '0.875rem', fontWeight: 800, color: '#ffffff' }}>
                      {s.symbol}
                    </div>
                    <div className="mono" style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-orange)', marginTop: '2px' }}>
                      {formatCurrency(s.price)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Terminal Boot Log */}
            <Terminal />
          </div>
        </div>
      </div>

      {/* ═══ HOW IT WORKS ═══ */}
      <div id="workflow-section" style={{ maxWidth: '960px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.1em',
            color: 'var(--accent-orange)', textTransform: 'uppercase', marginBottom: '8px'
          }}>
            How StockFlow Works
          </div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff', marginBottom: '8px' }}>
            Structured Trading Workflow
          </h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.6 }}>
            Designed for clear and risk-free simulation of equity trading and portfolio management.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
          {STEPS.map(({ icon: Icon, step, title, color, colorBg, colorBdr, glow, desc }) => (
            <div
              key={step}
              className="card step-card-interactive"
              style={{
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                borderColor: colorBdr,
                boxShadow: `0 6px 18px rgba(0,0,0,0.6), ${glow}`
              }}
            >
              <div style={{
                position: 'absolute', top: '12px', right: '14px',
                fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 900,
                color: 'rgba(255,255,255,0.04)', lineHeight: 1
              }}>
                {step}
              </div>
              <div style={{
                width: '42px', height: '42px', borderRadius: '10px',
                backgroundColor: colorBg, border: `1px solid ${colorBdr}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color, marginBottom: '16px'
              }}>
                <Icon size={20} />
              </div>
              <div style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px', letterSpacing: '0.02em' }}>
                {title}
              </div>
              <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ RECRUITER-FACING ENGINEERING SECTION ═══ */}
      <div style={{ maxWidth: '960px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.1em', color: '#A78BFA', textTransform: 'uppercase', marginBottom: '8px' }}>
            Architecture &amp; Quality
          </div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 800, letterSpacing: '-0.035em', color: '#ffffff', marginBottom: '8px' }}>
            Engineering Highlights
          </h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.6 }}>
            Robust, production-grade architecture implementing exact financial accounting formulas and transactional integrity.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {/* Built With */}
          <div style={{
            background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Code2 size={20} color="var(--accent-orange)" />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff' }}>Built With</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                { name: 'Java 21', type: 'Language' },
                { name: 'Spring Boot', type: 'Backend Framework' },
                { name: 'Spring Data JPA', type: 'ORM & Persistence' },
                { name: 'REST API', type: 'Contract Design' },
                { name: 'React 18', type: 'Frontend UI' },
                { name: 'Vite', type: 'Build Tool' },
                { name: 'H2 Database', type: 'In-Memory DB' },
                { name: 'Maven', type: 'Dependency Mgr' }
              ].map(tech => (
                <div key={tech.name} style={{
                  padding: '8px 12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)'
                }}>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#ffffff' }}>{tech.name}</div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{tech.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights & Testing */}
          <div style={{
            background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
            border: '1px solid var(--border-main)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <ShieldCheck size={20} color="#22C55E" />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff' }}>Core Highlights</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { title: 'Transactional Trading Logic', desc: 'Atomic buy/sell operations with strict balance checks' },
                { title: 'Weighted Average Cost Basis', desc: 'Accurate dynamic average calculation across multiple buys' },
                { title: 'Realized & Unrealized P/L', desc: 'Exact real-time calculation and historical audit trails' },
                { title: 'Portfolio Valuation', desc: 'Instant recalculation of equity positions and cash balance' },
                { title: 'Automated Backend Testing', desc: '27 automated JUnit & MockMvc backend tests passing' }
              ].map(item => (
                <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#22C55E" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#ffffff' }}>{item.title}: </span>
                    <span style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ SYSTEM STATUS OVERVIEW ═══ */}
      <div style={{ maxWidth: '720px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.1em', color: '#06B6D4', textTransform: 'uppercase', marginBottom: '8px' }}>
            System Integrity
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', color: '#ffffff' }}>System Status</h2>
        </div>

        <div style={{
          background: 'linear-gradient(180deg, #111218 0%, #0A0B0E 100%)',
          border: '1px solid var(--border-main)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)'
        }}>
          {[
            { name: 'Trading Engine', sub: 'Instant execution & transactional validation', status: systemStatus === 'operational' ? 'System Operational' : systemStatus === 'error' ? 'Unreachable' : 'Checking...', color: '#22C55E' },
            { name: 'Portfolio Manager', sub: 'Position tracking & P/L calculation', status: systemStatus === 'operational' ? 'System Operational' : systemStatus === 'error' ? 'Unknown' : 'Checking...', color: '#22C55E' },
            { name: 'Market Catalogue', sub: `${stocks.length || 60} simulated equities (30 India + 30 Global)`, status: 'Active', color: '#3B82F6' },
            { name: 'Simulation Environment', sub: 'Zero-risk educational demo capital', status: 'Active', color: '#A78BFA' },
          ].map((item, i, arr) => {
            const isOk = ['System Operational', 'Operational', 'Active', 'Ready'].includes(item.status);
            const isErr = ['Unreachable', 'Unknown'].includes(item.status);
            return (
              <div key={item.name} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 24px',
                borderBottom: i < arr.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff' }}>{item.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>{item.sub}</div>
                </div>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '4px 12px', borderRadius: 'var(--radius-full)',
                  fontSize: '0.71875rem', fontWeight: 800,
                  backgroundColor: isOk ? 'rgba(34,197,94,0.1)' : isErr ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.08)',
                  border: `1px solid ${isOk ? 'rgba(34,197,94,0.35)' : isErr ? 'rgba(239,68,68,0.35)' : 'rgba(245,158,11,0.25)'}`,
                  color: isOk ? '#22C55E' : isErr ? '#EF4444' : '#F59E0B',
                  boxShadow: isOk ? '0 0 10px rgba(34,197,94,0.2)' : 'none'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor', boxShadow: `0 0 6px currentColor` }} />
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══ FINAL CTA ═══ */}
      <div style={{
        maxWidth: '680px', margin: '0 auto', width: '100%', textAlign: 'center',
        padding: '48px 36px',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.09) 0%, rgba(17,18,24,0.95) 70%)',
        border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-xl)',
        boxShadow: '0 16px 40px rgba(0,0,0,0.8), 0 0 24px rgba(245,158,11,0.12)'
      }}>
        <div style={{
          width: '56px', height: '56px', borderRadius: '14px',
          backgroundColor: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent-orange)', margin: '0 auto 20px auto',
          boxShadow: '0 0 18px rgba(245,158,11,0.25)'
        }}>
          <TrendingUp size={26} strokeWidth={2.4} />
        </div>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 900, letterSpacing: '-0.035em', color: '#ffffff', marginBottom: '12px' }}>
          Ready to Start Trading?
        </h2>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '28px' }}>
          Your {formatCurrency(currentCash)} simulation portfolio is ready. Execute your first trade across Indian and global equities now.
        </p>
        <button
          id="final-cta-btn"
          className="btn btn-primary"
          style={{ padding: '15px 40px', fontSize: '1.0625rem', fontWeight: 800, borderRadius: 'var(--radius-md)' }}
          onClick={onEnterDashboard}
        >
          Open Trading Terminal <ArrowRight size={18} />
        </button>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '22px', fontSize: '0.78125rem', color: 'var(--text-tertiary)', flexWrap: 'wrap' }}>
          {['Zero real financial risk', 'Instant order receipts', 'Persistent simulation ledger'].map(item => (
            <span key={item} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={12} color="var(--profit-text)" /> {item}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default LandingPage;