import React from 'react';
import {
  TrendingUp,
  PieChart,
  Activity,
  ShoppingCart,
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const WORKFLOW_STEPS = [
  {
    icon: TrendingUp,
    step: '01',
    title: 'Explore Companies',
    color: '#3B82F6',
    colorBg: 'rgba(59, 130, 246, 0.12)',
    colorBdr: 'rgba(59, 130, 246, 0.35)',
    glow: '0 0 16px rgba(59, 130, 246, 0.25)',
    desc: 'Browse leading Indian and international companies, filter by region, and save favorites to your watchlist.'
  },
  {
    icon: ShoppingCart,
    step: '02',
    title: 'Place Demo Orders',
    color: '#22C55E',
    colorBg: 'rgba(34, 197, 94, 0.12)',
    colorBdr: 'rgba(34, 197, 94, 0.35)',
    glow: '0 0 16px rgba(34, 197, 94, 0.25)',
    desc: 'Buy and sell shares instantly using practice money with automatic balance and share checks.'
  },
  {
    icon: PieChart,
    step: '03',
    title: 'Track Your Investments',
    color: '#F59E0B',
    colorBg: 'rgba(245, 158, 11, 0.12)',
    colorBdr: 'rgba(245, 158, 11, 0.35)',
    glow: '0 0 16px rgba(245, 158, 11, 0.25)',
    desc: 'See the companies you own, average purchase price, and your current estimated profit or loss.'
  },
  {
    icon: Activity,
    step: '04',
    title: 'Review Performance',
    color: '#A78BFA',
    colorBg: 'rgba(167, 139, 250, 0.12)',
    colorBdr: 'rgba(167, 139, 250, 0.35)',
    glow: '0 0 16px rgba(167, 139, 250, 0.25)',
    desc: 'Check how your money is divided across companies, completed trade results, and full order history.'
  }
];

const TECH_STACK = [
  { name: 'Java 21 & Spring Boot 3', role: 'Backend Trading Engine' },
  { name: 'Spring Data JPA & H2', role: 'Database Storage' },
  { name: 'React 18 & Vite', role: 'Web User Interface' },
  { name: 'REST JSON API', role: 'Client–Server Communication' }
];

const PLATFORM_HIGHLIGHTS = [
  'Automatic cash balance & share ownership checks',
  'Weighted-average purchase price calculation',
  'Clear estimated & completed profit or loss tracking',
  'Automated backend JUnit & MockMvc test coverage'
];

export function LandingPage({
  onEnterDashboard,
  onExploreMarket,
  accountBalance,
  stocks = [],
  systemStatus = 'checking'
}) {
  const currentCash = accountBalance !== null ? accountBalance : 50000;
  const equityCount = stocks.length > 0 ? stocks.length : 50;

  const isOperational = systemStatus === 'operational';
  const isError = systemStatus === 'error';
  const statusLabel = isOperational ? 'Operational' : isError ? 'Backend Offline' : 'Connecting...';
  const statusColor = isOperational ? '#22C55E' : isError ? '#EF4444' : '#F59E0B';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '72px', paddingBottom: '48px' }}>
      {/* ═══ FOCUSED HERO SECTION WITH ORIGINAL MULTI-COLOUR GRADIENT ═══ */}
      <section style={{
        textAlign: 'center',
        padding: '40px 16px 8px 16px',
        maxWidth: '920px',
        margin: '0 auto',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: 'clamp(2.125rem, 4.6vw, 3.375rem)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.18,
          color: '#ffffff',
          marginBottom: '18px'
        }}>
          StockFlow –{' '}
          <span
            className="heading-gradient-hero"
            style={{
              background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline'
            }}
          >
            Simulated Stock Trading &amp; Portfolio Analytics
          </span>
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.0625rem)',
          color: 'var(--text-secondary)',
          maxWidth: '660px',
          margin: '0 auto 28px auto',
          lineHeight: 1.65
        }}>
          Practice buying and selling shares of {equityCount} leading Indian and international companies, track your portfolio, and view profit or loss — with zero real financial risk.
        </p>

        {/* Primary & Secondary CTAs */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '28px'
        }}>
          <button
            id="start-trading-btn"
            type="button"
            className="btn btn-primary"
            style={{
              padding: '14px 34px',
              fontSize: '0.96875rem',
              fontWeight: 800,
              borderRadius: 'var(--radius-md)'
            }}
            onClick={onEnterDashboard}
          >
            Start Trading <ArrowRight size={17} />
          </button>

          <button
            id="explore-markets-btn"
            type="button"
            className="btn btn-secondary"
            style={{
              padding: '14px 28px',
              fontSize: '0.96875rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              borderColor: 'rgba(59, 130, 246, 0.35)',
              color: '#93C5FD'
            }}
            onClick={onExploreMarket || onEnterDashboard}
          >
            Explore Companies
          </button>
        </div>

        {/* Restored Colored System Callout Strip */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          padding: '10px 22px',
          backgroundColor: '#0F1015',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 'var(--radius-md)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              backgroundColor: '#22C55E', boxShadow: '0 0 10px #22C55E'
            }} />
            <span className="mono" style={{ fontSize: '0.875rem', fontWeight: 800, color: '#22C55E', textShadow: '0 0 10px rgba(34,197,94,0.35)' }}>
              {formatCurrency(currentCash)} Demo Cash
            </span>
          </div>

          <span style={{ color: 'rgba(255,255,255,0.2)' }} aria-hidden="true">|</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              backgroundColor: '#3B82F6', boxShadow: '0 0 10px #3B82F6'
            }} />
            <span className="mono" style={{ fontSize: '0.875rem', fontWeight: 800, color: '#60A5FA' }}>
              {equityCount} Available Companies
            </span>
          </div>

          <span style={{ color: 'rgba(255,255,255,0.2)' }} aria-hidden="true">|</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              backgroundColor: '#A78BFA', boxShadow: '0 0 10px #A78BFA'
            }} />
            <span style={{ fontSize: '0.84375rem', fontWeight: 800, color: '#C084FC', letterSpacing: '0.02em' }}>
              Instant Demo Orders
            </span>
          </div>
        </div>
      </section>

      {/* ═══ CORE WORKFLOW SECTION WITH COLORED BORDERS & HOVER LIFT ═══ */}
      <section style={{ maxWidth: '1040px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.1em',
            color: 'var(--accent-orange)', textTransform: 'uppercase', marginBottom: '8px'
          }}>
            Trading Cycle
          </div>
          <h2 className="heading-gradient-amber" style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            marginBottom: '8px'
          }}>
            How StockFlow Works
          </h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.6 }}>
            Four straightforward steps from market discovery to portfolio insights.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px'
        }}>
          {WORKFLOW_STEPS.map(({ icon: Icon, step, title, color, colorBg, colorBdr, glow, desc }) => (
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
                color: 'rgba(255,255,255,0.05)', lineHeight: 1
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
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px', letterSpacing: '0.01em' }}>
                {title}
              </h3>
              <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ LOWER TECHNICAL & SYSTEM DETAILS ═══ */}
      <section style={{ maxWidth: '1040px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(167, 139, 250, 0.14)',
            border: '1px solid rgba(192, 132, 252, 0.42)',
            boxShadow: '0 0 14px rgba(167, 139, 250, 0.22)',
            fontSize: '0.6875rem', fontWeight: 800, letterSpacing: '0.1em',
            color: '#C084FC', textTransform: 'uppercase', marginBottom: '10px'
          }}>
            Architecture &amp; Quality
          </div>
          <h2 className="heading-gradient-overview" style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            marginBottom: '8px'
          }}>
            Architecture &amp; Simulation Overview
          </h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.6 }}>
            Technical implementation details and live engine diagnostics.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '18px'
        }}>
          {/* Tech Stack & Engine Status */}
          <div
            className="card card-interactive card-neon-blue"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              background: 'radial-gradient(ellipse at 0% 0%, rgba(59, 130, 246, 0.11) 0%, rgba(15, 17, 24, 0.96) 65%)',
              borderColor: 'rgba(59, 130, 246, 0.45)',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.7), 0 0 22px rgba(59, 130, 246, 0.18)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '34px', height: '34px', borderRadius: '9px',
                  backgroundColor: 'rgba(59, 130, 246, 0.16)',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#38BDF8',
                  boxShadow: '0 0 14px rgba(59, 130, 246, 0.25)'
                }}>
                  <Code2 size={17} />
                </div>
                <h3 className="heading-gradient-blue" style={{ fontSize: '1.0625rem', fontWeight: 800 }}>
                  Technology Stack
                </h3>
              </div>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.71875rem',
                fontWeight: 800,
                backgroundColor: isOperational ? 'rgba(34,197,94,0.14)' : isError ? 'rgba(239,68,68,0.14)' : 'rgba(245,158,11,0.12)',
                border: `1px solid ${isOperational ? 'rgba(34,197,94,0.45)' : isError ? 'rgba(239,68,68,0.45)' : 'rgba(245,158,11,0.35)'}`,
                color: statusColor,
                boxShadow: isOperational ? '0 0 12px rgba(34,197,94,0.28)' : 'none'
              }}>
                <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: statusColor,
                  boxShadow: `0 0 8px ${statusColor}`
                }} />
                {statusLabel}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px' }}>
              {TECH_STACK.map(item => (
                <div
                  key={item.name}
                  className="tech-stack-tile"
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#F8FAFC' }}>{item.name}</div>
                  <div style={{ fontSize: '0.71875rem', color: '#7DD3FC', fontWeight: 600, marginTop: '2px' }}>{item.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Capabilities */}
          <div
            className="card card-interactive card-neon-green"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              background: 'radial-gradient(ellipse at 100% 0%, rgba(34, 197, 94, 0.11) 0%, rgba(15, 17, 24, 0.96) 65%)',
              borderColor: 'rgba(34, 197, 94, 0.45)',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.7), 0 0 22px rgba(34, 197, 94, 0.18)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '34px', height: '34px', borderRadius: '9px',
                backgroundColor: 'rgba(34, 197, 94, 0.16)',
                border: '1px solid rgba(74, 222, 128, 0.45)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#4ADE80',
                boxShadow: '0 0 14px rgba(34, 197, 94, 0.25)'
              }}>
                <ShieldCheck size={17} />
              </div>
              <h3 className="heading-gradient-green" style={{ fontSize: '1.0625rem', fontWeight: 800 }}>
                Simulation Integrity
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {PLATFORM_HIGHLIGHTS.map(text => (
                <div
                  key={text}
                  className="integrity-item"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '6px 10px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(34, 197, 94, 0.04)',
                    border: '1px solid rgba(34, 197, 94, 0.16)'
                  }}
                >
                  <CheckCircle2 size={15} color="#4ADE80" style={{ flexShrink: 0, filter: 'drop-shadow(0 0 4px rgba(34, 197, 94, 0.45))' }} />
                  <span style={{ fontSize: '0.84375rem', fontWeight: 500, color: '#E2E8F0' }}>{text}</span>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 'auto',
              paddingTop: '12px',
              borderTop: '1px solid rgba(34, 197, 94, 0.25)',
              fontSize: '0.75rem',
              color: '#9CA3AF'
            }}>
              All stock prices and cash balances use demo values for practice and learning only.
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RESTORED GLOWING FINAL CTA ═══ */}
      <section
        className="card-interactive card-neon-amber"
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          width: '100%',
          textAlign: 'center',
          padding: '44px 32px',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.16) 0%, rgba(17,18,24,0.96) 72%)',
          border: '1px solid rgba(245,158,11,0.48)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 18px 44px rgba(0,0,0,0.85), 0 0 32px rgba(245,158,11,0.18)'
        }}
      >
        <div style={{
          width: '54px', height: '54px', borderRadius: '14px',
          backgroundColor: 'rgba(245,158,11,0.18)', border: '1px solid rgba(251,191,36,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#FBBF24', margin: '0 auto 18px auto',
          boxShadow: '0 0 22px rgba(245,158,11,0.35)'
        }}>
          <TrendingUp size={25} strokeWidth={2.4} />
        </div>
        <h2 className="heading-gradient-amber" style={{ fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '10px' }}>
          Ready to build your simulated portfolio?
        </h2>
        <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '26px' }}>
          Open the trading terminal with <strong className="mono" style={{ color: '#22C55E' }}>{formatCurrency(currentCash)}</strong> in demo cash.
        </p>
        <button
          id="bottom-start-trading-btn"
          type="button"
          className="btn btn-primary"
          style={{
            padding: '14px 36px',
            fontSize: '1rem',
            fontWeight: 800,
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 0 24px rgba(245, 158, 11, 0.45), 0 6px 16px rgba(0, 0, 0, 0.5)'
          }}
          onClick={onEnterDashboard}
        >
          Start Trading <ArrowRight size={17} />
        </button>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '0.78125rem', color: '#9CA3AF', flexWrap: 'wrap' }}>
          {['Zero real financial risk', 'Instant order receipts', 'Persistent simulation ledger'].map(item => (
            <span key={item} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={12} color="#4ADE80" /> {item}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
