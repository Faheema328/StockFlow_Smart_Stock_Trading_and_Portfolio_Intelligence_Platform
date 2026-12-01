import React, { useState, useEffect, useCallback } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Market } from './pages/Market';
import { Portfolio } from './pages/Portfolio';
import { TradeHistory } from './pages/TradeHistory';
import { Performance } from './pages/Performance';
import { StockDetail } from './pages/StockDetail';
import { BuySellModal } from './components/BuySellModal';
import { LoadingState, ErrorState, EmptyState } from './components/UIStates';
import { api } from './services/api';

const TAB_TO_PATH = {
  landing: '/',
  dashboard: '/dashboard',
  market: '/market',
  portfolio: '/portfolio',
  performance: '/performance',
  trades: '/trades'
};

function getActiveTabFromPathname(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (clean === '/') return 'landing';
  if (clean === '/dashboard') return 'dashboard';
  if (clean === '/market') return 'market';
  if (clean === '/portfolio') return 'portfolio';
  if (clean === '/performance') return 'performance';
  if (clean === '/trades') return 'trades';
  if (clean.startsWith('/stocks/')) return 'stockdetail';
  return 'landing';
}

function StockDetailRoute({ stocks, portfolio, trades, onBuy, onSell, onBack }) {
  const { symbol } = useParams();
  const normalized = decodeURIComponent(symbol || '').trim().toUpperCase();
  const matchedStock = stocks.find(s => s.symbol.toUpperCase() === normalized);

  if (!matchedStock) {
    return (
      <EmptyState
        title="Company Not Found"
        message={`No listed company matches ticker "${normalized || symbol || ''}".`}
        actionText="Back to Companies"
        onAction={onBack}
      />
    );
  }

  return (
    <StockDetail
      stock={matchedStock}
      holding={portfolio.find(p => p.symbol === matchedStock.symbol)}
      relatedTrades={trades}
      onBuy={onBuy}
      onSell={onSell}
      onBack={onBack}
    />
  );
}

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = getActiveTabFromPathname(location.pathname);

  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [trades, setTrades] = useState([]);
  const [accountBalance, setAccountBalance] = useState(null);
  const [systemStatus, setSystemStatus] = useState('checking');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'BUY',
    stock: null,
    ownedQuantity: 0
  });

  // Ensure route transitions start cleanly at the top of the viewport
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const fetchData = useCallback(async (isInitial = false) => {
    if (isInitial) setLoading(true);
    setError(null);
    try {
      const [stocksData, portfolioData, tradesData, accountData] = await Promise.all([
        api.getStocks(),
        api.getPortfolio(),
        api.getTrades(),
        api.getAccount()
      ]);
      setStocks(stocksData || []);
      setPortfolio(portfolioData || []);
      setTrades(tradesData || []);
      setAccountBalance(accountData ? accountData.balance : 0);
      setSystemStatus('operational');
    } catch (err) {
      console.error('Error fetching data from Java backend:', err);
      setError(err.message || 'Unable to communicate with Java Spring Boot backend');
      setSystemStatus('error');
    } finally {
      if (isInitial) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(true);
  }, [fetchData]);

  const resolveStock = (stock) => {
    if (!stock) return null;
    const match = stocks.find(s => s.symbol === stock.symbol);
    return match ? { ...match, ...stock, companyName: stock.companyName || match.companyName } : stock;
  };

  const handleOpenBuy = (stock) => {
    const resolved = resolveStock(stock);
    const existingHolding = portfolio.find(p => p.symbol === resolved.symbol);
    setModalState({
      isOpen: true,
      mode: 'BUY',
      stock: resolved,
      ownedQuantity: existingHolding ? existingHolding.quantity : 0
    });
  };

  const handleOpenSell = (stock) => {
    const resolved = resolveStock(stock);
    const existingHolding = portfolio.find(p => p.symbol === resolved.symbol);
    setModalState({
      isOpen: true,
      mode: 'SELL',
      stock: resolved,
      ownedQuantity: existingHolding ? existingHolding.quantity : (resolved.quantity || 0)
    });
  };

  const handleCloseModal = () => setModalState(prev => ({ ...prev, isOpen: false }));

  const handleTradeSuccess = () => fetchData(false);

  const handleSelectStock = (stock) => {
    const resolved = resolveStock(stock);
    if (!resolved || !resolved.symbol) return;
    navigate(`/stocks/${encodeURIComponent(resolved.symbol.toUpperCase())}`);
  };

  const handleTabChange = (tab) => {
    const targetPath = TAB_TO_PATH[tab] || '/';
    navigate(targetPath);
  };

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        accountBalance={accountBalance}
        onLogoClick={() => navigate('/')}
        systemStatus={systemStatus}
      />

      <main className="main-content">
        {loading ? (
          <LoadingState message="Connecting to StockFlow Practice Trading Platform..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => fetchData(true)} />
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <LandingPage
                  onEnterDashboard={() => navigate('/dashboard')}
                  onExploreMarket={() => navigate('/market')}
                  accountBalance={accountBalance}
                  portfolio={portfolio}
                  trades={trades}
                  stocks={stocks}
                  systemStatus={systemStatus}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  accountBalance={accountBalance || 0}
                  stocks={stocks}
                  portfolio={portfolio}
                  trades={trades}
                  onBuy={handleOpenBuy}
                  onSell={handleOpenSell}
                  onNavigate={handleTabChange}
                  onSelectStock={handleSelectStock}
                />
              }
            />
            <Route
              path="/market"
              element={
                <Market
                  stocks={stocks}
                  portfolio={portfolio}
                  trades={trades}
                  onBuy={handleOpenBuy}
                  onSell={handleOpenSell}
                  onSelectStock={handleSelectStock}
                />
              }
            />
            <Route
              path="/stocks/:symbol"
              element={
                <StockDetailRoute
                  stocks={stocks}
                  portfolio={portfolio}
                  trades={trades}
                  onBuy={handleOpenBuy}
                  onSell={handleOpenSell}
                  onBack={() => navigate('/market')}
                />
              }
            />
            <Route
              path="/portfolio"
              element={
                <Portfolio
                  portfolio={portfolio}
                  onBuy={handleOpenBuy}
                  onSell={handleOpenSell}
                  onNavigate={handleTabChange}
                  onSelectStock={handleSelectStock}
                />
              }
            />
            <Route
              path="/trades"
              element={<TradeHistory trades={trades} />}
            />
            <Route
              path="/performance"
              element={
                <Performance
                  accountBalance={accountBalance || 0}
                  stocks={stocks}
                  portfolio={portfolio}
                  trades={trades}
                  onBuy={handleOpenBuy}
                  onSell={handleOpenSell}
                  onNavigate={handleTabChange}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>

      <BuySellModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        initialMode={modalState.mode}
        stock={modalState.stock}
        ownedQuantity={modalState.ownedQuantity}
        accountBalance={accountBalance || 0}
        onTradeSuccess={handleTradeSuccess}
        onNavigate={handleTabChange}
      />

      {/* Clean System Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-main)',
        padding: '20px 24px',
        backgroundColor: '#060608',
        fontSize: '0.8125rem',
        color: 'var(--text-tertiary)'
      }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: systemStatus === 'operational' ? '#22C55E' : '#EF4444', boxShadow: systemStatus === 'operational' ? '0 0 8px #22C55E' : '0 0 8px #EF4444' }} />
            {systemStatus === 'operational' ? 'System Online' : 'Backend Offline'}
            <span style={{ color: 'var(--border-bright)', margin: '0 4px' }}>·</span>
            STOCK_TRADING_PLATFORM · PROTOTYPE V1.0
          </span>
          <span>Simulated Trading Environment · Zero Real Financial Risk</span>
        </div>
      </footer>
    </div>
  );
}
export default App;
