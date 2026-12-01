import React from 'react';

/**
 * StockLogo provides clean, local vector brand marks for all 50 listed companies
 * (25 Indian market leaders + 25 International companies), plus legacy fallbacks.
 * Size is configurable (default 36px).
 */
export function StockLogo({ symbol, size = 36, style = {} }) {
  const sym = (symbol || '').toUpperCase().trim();

  const containerStyle = {
    width: `${size}px`,
    height: `${size}px`,
    minWidth: `${size}px`,
    minHeight: `${size}px`,
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
    ...style
  };

  switch (sym) {
    // ═══════════════════════════════════════════════
    // 30 INDIAN EQUITIES
    // ═══════════════════════════════════════════════
    case 'TCS':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004D99 0%, #001F3F 100%)', border: '1px solid rgba(0,140,230,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.34}px`, color: '#FFFFFF', letterSpacing: '0.02em' }}>
            TCS
          </span>
        </div>
      );

    case 'INFOSYS':
    case 'INFY':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004B87 0%, #002244 100%)', border: '1px solid rgba(0,124,195,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
            Infy
          </span>
        </div>
      );

    case 'RELIANCE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #990011 0%, #4D0008 100%)', border: '1px solid rgba(230,30,50,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.42}px`, color: '#FFD700' }}>
            R
          </span>
        </div>
      );

    case 'HDFCBANK':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #003366 0%, #001A33 100%)', border: '1px solid rgba(0,76,143,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.28}px`, color: '#ED1C24' }}>
            HDFC
          </span>
        </div>
      );

    case 'ICICIBANK':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #8B2500 0%, #4A1400 100%)', border: '1px solid rgba(245,130,32,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#FF9933' }}>
            ICICI
          </span>
        </div>
      );

    case 'SBIN':
    case 'SBI':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #008080 0%, #003333 100%)', border: '1px solid rgba(0,180,180,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.34}px`, color: '#FFFFFF' }}>
            SBI
          </span>
        </div>
      );

    case 'BHARTIARTL':
    case 'AIRTEL':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #E60000 0%, #800000 100%)', border: '1px solid rgba(255,50,50,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            airtel
          </span>
        </div>
      );

    case 'ITC':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #003366 0%, #001A33 100%)', border: '1px solid rgba(218,165,32,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.36}px`, color: '#DAA520' }}>
            ITC
          </span>
        </div>
      );

    case 'LT':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004080 0%, #002040 100%)', border: '1px solid rgba(0,120,240,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.38}px`, color: '#FFFFFF' }}>
            L&amp;T
          </span>
        </div>
      );

    case 'AXISBANK':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #990033 0%, #4D001A 100%)', border: '1px solid rgba(175,20,70,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            AXIS
          </span>
        </div>
      );

    case 'KOTAKBANK':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #CC0000 0%, #660000 100%)', border: '1px solid rgba(255,50,50,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            kotak
          </span>
        </div>
      );

    case 'HINDUNILVR':
    case 'HUL':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #002060 0%, #001030 100%)', border: '1px solid rgba(50,120,220,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.34}px`, color: '#38BDF8' }}>
            HUL
          </span>
        </div>
      );

    case 'SUNPHARMA':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #FF6600 0%, #993300 100%)', border: '1px solid rgba(255,140,0,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            SUN
          </span>
        </div>
      );

    case 'MARUTI':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #003399 0%, #001A4D 100%)', border: '1px solid rgba(230,30,50,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            MSI
          </span>
        </div>
      );

    case 'MM':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #CC0000 0%, #660000 100%)', border: '1px solid rgba(255,60,60,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.36}px`, color: '#FFFFFF' }}>
            M&amp;M
          </span>
        </div>
      );

    case 'TATAMOTORS':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #00539B 0%, #002B52 100%)', border: '1px solid rgba(0,83,155,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            TATA
          </span>
        </div>
      );

    case 'BAJFINANCE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004080 0%, #002040 100%)', border: '1px solid rgba(0,130,240,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#60A5FA' }}>
            BAJAJ
          </span>
        </div>
      );

    case 'BAJAJFINSV':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #003366 0%, #001A33 100%)', border: '1px solid rgba(0,100,200,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FBBF24' }}>
            BFSV
          </span>
        </div>
      );

    case 'ADANIENT':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1A365D 0%, #0F172A 100%)', border: '1px solid rgba(56,189,248,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#38BDF8' }}>
            ADANI
          </span>
        </div>
      );

    case 'ADANIPORTS':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #0F766E 0%, #134E4A 100%)', border: '1px solid rgba(45,212,191,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#2DD4BF' }}>
            APSEZ
          </span>
        </div>
      );

    case 'WIPRO':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #2D1436 0%, #15091A 100%)', border: '1px solid rgba(167,139,250,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#C084FC' }}>
            Wipro
          </span>
        </div>
      );

    case 'HCLTECH':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #005080 0%, #002840 100%)', border: '1px solid rgba(0,160,240,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#38BDF8' }}>
            HCL
          </span>
        </div>
      );

    case 'TECHM':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #7F1D1D 0%, #450A0A 100%)', border: '1px solid rgba(248,113,113,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#F87171' }}>
            TechM
          </span>
        </div>
      );

    case 'TITAN':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1C1917 0%, #0C0A09 100%)', border: '1px solid rgba(251,191,36,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FBBF24', letterSpacing: '0.04em' }}>
            TITAN
          </span>
        </div>
      );

    case 'ASIANPAINT':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #831843 0%, #500724 100%)', border: '1px solid rgba(244,114,182,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#F472B6' }}>
            Asian
          </span>
        </div>
      );

    case 'NESTLEIND':
    case 'NESTLE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1E3A8A 0%, #172554 100%)', border: '1px solid rgba(147,197,253,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#93C5FD' }}>
            Nestle
          </span>
        </div>
      );

    case 'ULTRACEMCO':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #78350F 0%, #451A03 100%)', border: '1px solid rgba(251,191,36,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FDE68A' }}>
            Ultra
          </span>
        </div>
      );

    case 'POWERGRID':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #065F46 0%, #064E3B 100%)', border: '1px solid rgba(52,211,153,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#34D399' }}>
            PGCIL
          </span>
        </div>
      );

    case 'NTPC':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)', border: '1px solid rgba(96,165,250,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#60A5FA' }}>
            NTPC
          </span>
        </div>
      );

    case 'ONGC':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #991B1B 0%, #7F1D1D 100%)', border: '1px solid rgba(248,113,113,0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#FFFFFF' }}>
            ONGC
          </span>
        </div>
      );

    // ═══════════════════════════════════════════════
    // 30 GLOBAL EQUITIES
    // ═══════════════════════════════════════════════
    case 'NVDA':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1A4D1A 0%, #0A1F0A 100%)', border: '1px solid rgba(118, 185, 0, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#76B900', letterSpacing: '-0.02em' }}>
            NVDA
          </span>
        </div>
      );

    case 'AAPL':
    case 'APPLE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #2D3139 0%, #17181C 100%)', border: '1px solid rgba(255,255,255,0.25)' }}>
          <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.93.04-2.02.63-2.66 1.38-.56.65-1.06 1.7-0.93 2.74 1.04.08 2.07-.5 2.67-1.25z" />
          </svg>
        </div>
      );

    case 'GOOGL':
    case 'GOOG':
    case 'GOOGLE':
      return (
        <div style={{ ...containerStyle, background: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)' }}>
          <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
            <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.97 0 12s.45 3.83 1.25 5.42l4.03-3.15z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
          </svg>
        </div>
      );

    case 'MSFT':
    case 'MICROSOFT':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #0F172A 0%, #020617 100%)', border: '1px solid rgba(56, 189, 248, 0.35)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', width: `${size * 0.44}px`, height: `${size * 0.44}px` }}>
            <div style={{ background: '#F25022' }} />
            <div style={{ background: '#7FBA00' }} />
            <div style={{ background: '#00A4EF' }} />
            <div style={{ background: '#FFB900' }} />
          </div>
        </div>
      );

    case 'AMZN':
    case 'AMAZON':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #131921 0%, #0F1111 100%)', border: '1px solid rgba(255, 153, 0, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#FF9900' }}>
            amzn
          </span>
        </div>
      );

    case 'META':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #00457C 0%, #002244 100%)', border: '1px solid rgba(0, 129, 251, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#0081FB' }}>
            META
          </span>
        </div>
      );

    case 'TSM':
    case 'TSMC':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)', border: '1px solid rgba(239, 68, 68, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#EF4444' }}>
            TSMC
          </span>
        </div>
      );

    case 'AVGO':
    case 'BROADCOM':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #7F1D1D 0%, #450A0A 100%)', border: '1px solid rgba(220, 38, 38, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            AVGO
          </span>
        </div>
      );

    case 'TSLA':
    case 'TESLA':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #2D1414 0%, #170A0A 100%)', border: '1px solid rgba(232, 33, 39, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.38}px`, color: '#E82127', letterSpacing: '0.04em' }}>
            T
          </span>
        </div>
      );

    case 'BRK':
    case 'BERKSHIRE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)', border: '1px solid rgba(148, 163, 184, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#F1F5F9' }}>
            BRK
          </span>
        </div>
      );

    case 'LLY':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #991B1B 0%, #450A0A 100%)', border: '1px solid rgba(239, 68, 68, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 900, fontSize: `${size * 0.36}px`, color: '#FFFFFF' }}>
            Lilly
          </span>
        </div>
      );

    case 'JPM':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #0B2545 0%, #041021 100%)', border: '1px solid rgba(59, 130, 246, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#FFFFFF' }}>
            JPM
          </span>
        </div>
      );

    case 'WMT':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004C87 0%, #002244 100%)', border: '1px solid rgba(255, 194, 32, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFC220' }}>
            WMT
          </span>
        </div>
      );

    case 'V':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #1A1F71 0%, #0D1038 100%)', border: '1px solid rgba(247, 182, 0, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontStyle: 'italic', fontSize: `${size * 0.42}px`, color: '#F7B600' }}>
            V
          </span>
        </div>
      );

    case 'MA':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #111827 0%, #030712 100%)', border: '1px solid rgba(235, 0, 27, 0.45)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: `${size * 0.28}px`, height: `${size * 0.28}px`, borderRadius: '50%', backgroundColor: '#EB001B', opacity: 0.95 }} />
            <div style={{ width: `${size * 0.28}px`, height: `${size * 0.28}px`, borderRadius: '50%', backgroundColor: '#F79E1B', marginLeft: `-${size * 0.1}px`, opacity: 0.95 }} />
          </div>
        </div>
      );

    case 'ASML':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #0C2340 0%, #05101E 100%)', border: '1px solid rgba(0, 163, 224, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.28}px`, color: '#00A3E0' }}>
            ASML
          </span>
        </div>
      );

    case 'ORCL':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #7F1D1D 0%, #3B0707 100%)', border: '1px solid rgba(239, 68, 68, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            ORCL
          </span>
        </div>
      );

    case 'COST':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #005A9C 0%, #002D4E 100%)', border: '1px solid rgba(227, 24, 55, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#E31837' }}>
            COST
          </span>
        </div>
      );

    case 'HD':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #F96302 0%, #C44E02 100%)', border: '1px solid rgba(249, 99, 2, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.36}px`, color: '#FFFFFF' }}>
            HD
          </span>
        </div>
      );

    case 'PG':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #003CAE 0%, #001F5C 100%)', border: '1px solid rgba(59, 130, 246, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 900, fontStyle: 'italic', fontSize: `${size * 0.36}px`, color: '#FFFFFF' }}>
            P&amp;G
          </span>
        </div>
      );

    case 'NFLX':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #141414 0%, #080808 100%)', border: '1px solid rgba(229, 9, 20, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.38}px`, color: '#E50914' }}>
            N
          </span>
        </div>
      );

    case 'JNJ':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #991B1B 0%, #500707 100%)', border: '1px solid rgba(239, 68, 68, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 900, fontSize: `${size * 0.34}px`, color: '#FFFFFF' }}>
            J&amp;J
          </span>
        </div>
      );

    case 'BAC':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #012169 0%, #001033 100%)', border: '1px solid rgba(227, 24, 55, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            BofA
          </span>
        </div>
      );

    case 'KO':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #F40009 0%, #800005 100%)', border: '1px solid rgba(244, 0, 9, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 900, fontSize: `${size * 0.36}px`, color: '#FFFFFF' }}>
            Coke
          </span>
        </div>
      );

    case 'PEP':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #004B93 0%, #002244 100%)', border: '1px solid rgba(227, 39, 38, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#E32726' }}>
            PEP
          </span>
        </div>
      );

    case 'ADBE':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #FA0F00 0%, #8A0800 100%)', border: '1px solid rgba(250, 15, 0, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.4}px`, color: '#FFFFFF' }}>
            A
          </span>
        </div>
      );

    case 'CRM':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #00A1E0 0%, #006087 100%)', border: '1px solid rgba(0, 161, 224, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            sales
          </span>
        </div>
      );

    case 'AMD':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #111827 0%, #030712 100%)', border: '1px solid rgba(237, 28, 36, 0.45)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px`, color: '#ED1C24' }}>
            AMD
          </span>
        </div>
      );

    case 'CSCO':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #049FD9 0%, #024E6B 100%)', border: '1px solid rgba(4, 159, 217, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.3}px`, color: '#FFFFFF' }}>
            CISCO
          </span>
        </div>
      );

    case 'MCD':
      return (
        <div style={{ ...containerStyle, background: 'linear-gradient(135deg, #DA291C 0%, #7A120B 100%)', border: '1px solid rgba(255, 199, 44, 0.5)' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: `${size * 0.44}px`, color: '#FFC72C' }}>
            M
          </span>
        </div>
      );

    default:
      return (
        <div style={{
          ...containerStyle,
          background: 'linear-gradient(135deg, #1E2230 0%, #10121A 100%)',
          border: '1px solid rgba(245,158,11,0.35)',
          color: 'var(--accent-orange)'
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: `${size * 0.32}px` }}>
            {sym.slice(0, 3)}
          </span>
        </div>
      );
  }
}
export default StockLogo;
