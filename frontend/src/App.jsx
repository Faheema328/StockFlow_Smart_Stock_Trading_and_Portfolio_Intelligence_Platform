import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Market } from './pages/Market';
import { Portfolio } from './pages/Portfolio';
import { TradeHistory } from './pages/TradeHistory';
import { Performance } from './pages/Performance';
import { StockDetail } from './pages/StockDetail';
import { BuySellModal } from './components/BuySellModal';
import { LoadingState, ErrorState } from './components/UIStates';
import { api } from './services/api';

export function App() {
  // Landing/Home page is the FIRST page shown on root '/'
  const [activeTab, setActiveTab] = useState('landing');
  const [selectedStock, setSelectedStock] = useState(null);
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

  // Expose navigation for child dialogs and receipts
  useEffect(() => {
    window.__navigate = (tab) => {
      setSelectedStock(null);
      setActiveTab(tab);
    };
    return () => { delete window.__navigate; };
  }, []);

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

  const handleOpenBuy = (stock) => {
    const existingHolding = portfolio.find(p => p.symbol === stock.symbol);
    setModalState({
      isOpen: true,
      mode: 'BUY',
      stock,
      ownedQuantity: existingHolding ? existingHolding.quantity : 0
    });
  };

  const handleOpenSell = (stock) => {
    const existingHolding = portfolio.find(p => p.symbol === stock.symbol);
    setModalState({
      isOpen: true,
      mode: 'SELL',
      stock,
      ownedQuantity: existingHolding ? existingHolding.quantity : (stock.quantity || 0)
    });
  };

  const handleCloseModal = () => setModalState(prev => ({ ...prev, isOpen: false }));

  const handleTradeSuccess = () => fetchData(false);

  const handleSelectStock = (stock) => {
    setSelectedStock(stock);
    setActiveTab('stockdetail');
  };

  const handleTabChange = (tab) => {
    if (tab !== 'stockdetail') setSelectedStock(null);
    setActiveTab(tab);
  };

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        accountBalance={accountBalance}
        onLogoClick={() => { setSelectedStock(null); setActiveTab('landing'); }}
        systemStatus={systemStatus}
      />

      <main className="main-content">
        {loading ? (
          <LoadingState message="Connecting to StockFlow Simulation Engine..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => fetchData(true)} />
        ) : (
          <>
            {activeTab === 'landing' && (
              <LandingPage
                onEnterDashboard={() => setActiveTab('dashboard')}
                onExploreMarket={() => setActiveTab('market')}
                accountBalance={accountBalance}
                portfolio={portfolio}
                trades={trades}
                stocks={stocks}
                systemStatus={systemStatus}
              />
            )}
            {activeTab === 'dashboard' && (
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
            )}
            {activeTab === 'market' && (
              <Market
                stocks={stocks}
                portfolio={portfolio}
                trades={trades}
                onBuy={handleOpenBuy}
                onSell={handleOpenSell}
                onSelectStock={handleSelectStock}
              />
            )}
            {activeTab === 'stockdetail' && selectedStock && (
              <StockDetail
                stock={selectedStock}
                holding={portfolio.find(p => p.symbol === selectedStock.symbol)}
                relatedTrades={trades}
                onBuy={handleOpenBuy}
                onSell={handleOpenSell}
                onBack={() => handleTabChange('market')}
              />
            )}
            {activeTab === 'portfolio' && (
              <Portfolio
                portfolio={portfolio}
                onBuy={handleOpenBuy}
                onSell={handleOpenSell}
                onNavigate={handleTabChange}
              />
            )}
            {activeTab === 'trades' && (
              <TradeHistory trades={trades} />
            )}
            {activeTab === 'performance' && (
              <Performance
                accountBalance={accountBalance || 0}
                stocks={stocks}
                portfolio={portfolio}
                trades={trades}
                onBuy={handleOpenBuy}
                onSell={handleOpenSell}
                onNavigate={handleTabChange}
              />
            )}
          </>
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