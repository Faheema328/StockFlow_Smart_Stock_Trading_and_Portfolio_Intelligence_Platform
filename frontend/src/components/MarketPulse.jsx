import React, { useState, useMemo } from 'react';
import { TrendingUp, Activity, Sparkles, Zap, BarChart2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const TIMEFRAMES = [
  { id: '1D', label: '1D (Intraday)' },
  { id: '1W', label: '1W (Weekly)' },
  { id: '1M', label: '1M (Monthly)' }
];

export function MarketPulse({ stocks = [] }) {
  const [timeframe, setTimeframe] = useState('1D');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Compute composite simulated index from current stock prices
  const baseIndexVal = useMemo(() => {
    if (!stocks || stocks.length === 0) return 24500;
    const avg = stocks.reduce((sum, s) => sum + (s.currentPrice || 0), 0) / stocks.length;
    return Math.round(avg * 14.5);
  }, [stocks]);

  // Generate deterministic realistic trajectory points based on timeframe
  const chartData = useMemo(() => {
    const pointsCount = timeframe === '1D' ? 24 : timeframe === '1W' ? 28 : 30;
    const points = [];
    let current = baseIndexVal;
    
    // Deterministic pseudo-random seed per timeframe
    const seedMultiplier = timeframe === '1D' ? 1.0 : timeframe === '1W' ? 1.8 : 2.5;
    const trendBias = timeframe === '1D' ? 0.35 : timeframe === '1W' ? 0.6 : 0.8;

    for (let i = 0; i < pointsCount; i++) {
      const sinOffset = Math.sin((i / pointsCount) * Math.PI * 3.5) * (baseIndexVal * 0.015 * seedMultiplier);
      const cosOffset = Math.cos((i / pointsCount) * Math.PI * 2) * (baseIndexVal * 0.008);
      const drift = (i - pointsCount / 2) * (baseIndexVal * 0.0008 * trendBias);
      const val = Math.max(1000, current + sinOffset + cosOffset + drift);
      
      const timeLabel = timeframe === '1D'
        ? `${String(9 + Math.floor((i * 6.5) / pointsCount)).padStart(2, '0')}:${String((i * 15) % 60).padStart(2, '0')}`
        : timeframe === '1W'
        ? `Day ${(i % 7) + 1}`
        : `Day ${i + 1}`;

      const volume = Math.floor(45000 + Math.abs(Math.sin(i * 1.3)) * 120000);

      points.push({
        index: i,
        time: timeLabel,
        value: Math.round(val),
        volume: volume
      });
    }
    return points;
  }, [baseIndexVal, timeframe]);

  const minVal = Math.min(...chartData.map(d => d.value));
  const maxVal = Math.max(...chartData.map(d => d.value));
  const valRange = maxVal - minVal || 1;

  const startVal = chartData[0]?.value || baseIndexVal;
  const currentVal = hoveredPoint ? hoveredPoint.value : (chartData[chartData.length - 1]?.value || baseIndexVal);
  const diff = currentVal - startVal;
  const pctChange = ((diff / startVal) * 100).toFixed(2);
  const isPositive = diff >= 0;

  // Chart coordinates mapping (SVG 800 x 200)
  const svgWidth = 800;
  const svgHeight = 200;
  const padX = 20;
  const padY = 24;

  const svgPoints = chartData.map((d, i) => {
    const x = padX + (i / (chartData.length - 1)) * (svgWidth - padX * 2);
    const y = svgHeight - padY - ((d.value - minVal) / valRange) * (svgHeight - padY * 2);
    return { ...d, x, y };
  });

  const pathD = svgPoints.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = svgPoints[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${svgPoints[svgPoints.length - 1].x} ${svgHeight} L ${svgPoints[0].x} ${svgHeight} Z`;

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(17, 20, 29, 0.95) 0%, rgba(10, 12, 16, 0.98) 100%)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: 'var(--radius-lg)',
        padding: '22px 24px',
        boxShadow: '0 16px 36px rgba(0, 0, 0, 0.7), 0 0 24px rgba(59, 130, 246, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Neon Aura */}
      <div
        style={{
          position: 'absolute',
          top: '-40%',
          right: '5%',
          width: '350px',
          height: '250px',
          background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.12) 0%, rgba(167, 139, 250, 0.04) 50%, transparent 80%)',
          filter: 'blur(30px)',
          pointerEvents: 'none'
        }}
      />

      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60A5FA'
              }}
            >
              <Activity size={16} />
            </div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', margin: 0 }}>
              SIMULATED MARKET PULSE — Composite Index
            </h2>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '3px 9px',
                backgroundColor: 'rgba(167, 139, 250, 0.12)',
                border: '1px solid rgba(167, 139, 250, 0.35)',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.625rem',
                fontWeight: 800,
                color: '#C084FC',
                letterSpacing: '0.05em'
              }}
            >
              <Sparkles size={11} /> SIMULATED MARKET PULSE
            </span>
          </div>
          <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', margin: 0 }}>
            Simulated trend &amp; trading volume momentum across 60 Indian and global market leaders
          </p>
        </div>

        {/* Timeframe Selectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#0D0E14', padding: '4px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
          {TIMEFRAMES.map(tf => {
            const active = timeframe === tf.id;
            return (
              <button
                key={tf.id}
                onClick={() => {
                  setTimeframe(tf.id);
                  setHoveredPoint(null);
                }}
                style={{
                  padding: '5px 12px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  borderRadius: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: active ? 'var(--accent-orange)' : 'transparent',
                  color: active ? '#000000' : 'var(--text-secondary)',
                  boxShadow: active ? '0 0 10px rgba(245, 158, 11, 0.4)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                {tf.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Value & Stats Row */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div className="mono" style={{ fontSize: '1.875rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em' }}>
          {currentVal.toLocaleString('en-IN')} <span style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>PTS</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            className="mono"
            style={{
              fontSize: '0.9375rem',
              fontWeight: 800,
              color: isPositive ? 'var(--profit-text)' : 'var(--loss-text)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <TrendingUp size={15} style={{ transform: isPositive ? 'none' : 'rotate(180deg)' }} />
            {isPositive ? '+' : ''}{diff > 0 ? `+${diff}` : diff} ({isPositive ? '+' : ''}{pctChange}%)
          </span>
          <span style={{ fontSize: '0.71875rem', color: 'var(--text-tertiary)' }}>
            {hoveredPoint ? `@ ${hoveredPoint.time}` : `vs. period open`}
          </span>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '18px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <div>
            <span style={{ color: 'var(--text-tertiary)' }}>Day Range: </span>
            <span className="mono" style={{ color: '#ffffff', fontWeight: 700 }}>
              {minVal.toLocaleString('en-IN')} – {maxVal.toLocaleString('en-IN')}
            </span>
          </div>
          <div>
            <span style={{ color: 'var(--text-tertiary)' }}>Activity Rate: </span>
            <span className="mono" style={{ color: '#60A5FA', fontWeight: 700 }}>
              {hoveredPoint ? (hoveredPoint.volume).toLocaleString('en-IN') : '86,400'} units/hr
            </span>
          </div>
        </div>
      </div>

      {/* Interactive 3D SVG Trajectory Chart */}
      <div style={{ position: 'relative', width: '100%', height: '180px', marginTop: '10px' }}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
          preserveAspectRatio="none"
        >
          <defs>
            {/* Gradient for Line Area Fill */}
            <linearGradient id="pulseAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#06B6D4" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
            </linearGradient>

            {/* Gradient for Neon Stroke */}
            <linearGradient id="pulseNeonStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="85%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>

            {/* Neon Glow Filter */}
            <filter id="neonPulseGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid Guideline Lines */}
          {[0.25, 0.5, 0.75].map(ratio => (
            <line
              key={ratio}
              x1={padX}
              y1={svgHeight * ratio}
              x2={svgWidth - padX}
              y2={svgHeight * ratio}
              stroke="rgba(255, 255, 255, 0.06)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
          ))}

          {/* Simulated Activity Volume Bars */}
          {svgPoints.map((p, i) => {
            const barHeight = Math.max(8, (p.volume / 165000) * 45);
            const isHovered = hoveredPoint?.index === i;
            return (
              <rect
                key={`bar-${i}`}
                x={p.x - 3}
                y={svgHeight - barHeight}
                width={6}
                height={barHeight}
                rx={2}
                fill={isHovered ? 'rgba(245, 158, 11, 0.65)' : 'rgba(59, 130, 246, 0.2)'}
                style={{ transition: 'all 0.15s ease' }}
              />
            );
          })}

          {/* Area Fill */}
          <path d={areaD} fill="url(#pulseAreaGradient)" />

          {/* Neon Trajectory Line */}
          <path
            d={pathD}
            fill="none"
            stroke="url(#pulseNeonStroke)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#neonPulseGlow)"
          />

          {/* Active Hover / Current Endpoint Dot */}
          {(() => {
            const activePt = hoveredPoint ? svgPoints[hoveredPoint.index] : svgPoints[svgPoints.length - 1];
            if (!activePt) return null;
            return (
              <g>
                <circle
                  cx={activePt.x}
                  cy={activePt.y}
                  r="7"
                  fill="#F59E0B"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  filter="url(#neonPulseGlow)"
                />
                <circle
                  cx={activePt.x}
                  cy={activePt.y}
                  r="13"
                  fill="none"
                  stroke="#F59E0B"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
              </g>
            );
          })()}
        </svg>

        {/* Transparent Interactive Hover Overlay Columns */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex'
          }}
        >
          {svgPoints.map((p, i) => (
            <div
              key={`hover-${i}`}
              onMouseEnter={() => setHoveredPoint(p)}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{
                flex: 1,
                height: '100%',
                cursor: 'crosshair'
              }}
            />
          ))}
        </div>
      </div>

      {/* Footer Info Strip */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.6875rem',
          color: 'var(--text-tertiary)',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#22C55E', boxShadow: '0 0 6px #22C55E' }} />
          <span>Real-time Simulated Order Book Active</span>
        </div>
        <div>
          <span>60 Simulated Equities (30 India · 30 Global) · Zero Execution Latency</span>
        </div>
      </div>
    </div>
  );
}
export default MarketPulse;
