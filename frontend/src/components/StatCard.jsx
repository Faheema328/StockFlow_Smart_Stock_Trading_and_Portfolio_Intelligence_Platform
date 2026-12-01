import React from 'react';

export function StatCard({
  label,
  value,
  subtext,
  badgeText,
  badgeType = 'neutral',
  icon: Icon,
  accentColor,
  neonColor
}) {
  let badgeClass = 'badge-neutral';
  if (badgeType === 'profit') badgeClass = 'badge-profit';
  if (badgeType === 'loss') badgeClass = 'badge-loss';
  if (badgeType === 'buy') badgeClass = 'badge-buy';
  if (badgeType === 'sell') badgeClass = 'badge-sell';
  if (badgeType === 'orange') badgeClass = 'badge-orange';
  if (badgeType === 'blue') badgeClass = 'badge-blue';
  if (badgeType === 'purple') badgeClass = 'badge-purple';
  if (badgeType === 'pink') badgeClass = 'badge-pink';
  if (badgeType === 'cyan') badgeClass = 'badge-cyan';

  let neonBorderClass = '';
  if (neonColor === 'amber' || neonColor === 'orange') neonBorderClass = 'card-neon-amber';
  if (neonColor === 'green') neonBorderClass = 'card-neon-green';
  if (neonColor === 'blue') neonBorderClass = 'card-neon-blue';
  if (neonColor === 'purple') neonBorderClass = 'card-neon-purple';
  if (neonColor === 'pink') neonBorderClass = 'card-neon-pink';
  if (neonColor === 'cyan') neonBorderClass = 'card-neon-cyan';

  return (
    <div
      className={`card stat-card ${neonBorderClass}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Top Row: Label & Icon */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{
          fontSize: '0.6875rem',
          fontWeight: 700,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em'
        }}>
          {label}
        </span>
        {Icon && (
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid var(--border-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: accentColor || 'var(--text-secondary)'
          }}>
            <Icon size={16} />
          </div>
        )}
      </div>

      {/* Main Focus: Large Financial Metric */}
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
          <span
            className="mono"
            style={{
              fontSize: '1.5625rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: accentColor || '#ffffff',
              lineHeight: 1.1
            }}
          >
            {value}
          </span>
          {badgeText && (
            <span className={`badge ${badgeClass}`}>
              {badgeText}
            </span>
          )}
        </div>

        {subtext && (
          <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '5px' }}>
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
}
export default StatCard;
