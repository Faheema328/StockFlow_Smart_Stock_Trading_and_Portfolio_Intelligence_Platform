import React from 'react';
import { Loader2, AlertCircle, Inbox } from 'lucide-react';

export function LoadingState({ message = 'Loading financial data...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '56px 24px',
      color: 'var(--text-secondary)'
    }}>
      <Loader2 style={{ width: '30px', height: '30px', animation: 'spin 1s linear infinite', color: 'var(--accent-orange)' }} />
      <p style={{ marginTop: '14px', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{message}</p>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export function EmptyState({ title = 'No data available', message = 'No records found to display.', actionText, onAction }) {
  return (
    <div style={{
      textAlign: 'center',
      padding: '48px 24px',
      background: 'rgba(16, 16, 16, 0.6)',
      border: '1px dashed var(--border-main)',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '8px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-tertiary)',
        marginBottom: '12px'
      }}>
        <Inbox size={20} />
      </div>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>{title}</h3>
      <p style={{ fontSize: '0.84375rem', color: 'var(--text-secondary)', maxWidth: '380px', marginBottom: actionText ? '16px' : '0' }}>{message}</p>
      {actionText && (
        <button type="button" className="btn btn-primary" onClick={onAction} style={{ marginTop: '14px' }}>
          {actionText}
        </button>
      )}
    </div>
  );
}

export function ErrorState({ message = 'Failed to load data from backend server.', onRetry }) {
  return (
    <div style={{
      padding: '24px',
      background: 'var(--loss-bg)',
      border: '1px solid var(--loss-border)',
      borderRadius: 'var(--radius-md)',
      color: 'var(--loss-text)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
        <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h4 style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '2px', color: '#EF4444' }}>Backend Connection Issue</h4>
          <p style={{ fontSize: '0.84375rem', opacity: 0.9 }}>{message}</p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          className="btn btn-secondary"
          style={{ border: '1px solid var(--loss-border)', color: '#EF4444', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
          onClick={onRetry}
        >
          Retry Connection
        </button>
      )}
    </div>
  );
}
