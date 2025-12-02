import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import CryptoTable from './components/CryptoTable'
import CryptoDetail from './components/CryptoDetail'
import Trading from './components/Trading'
import { useTheme } from './contexts/ThemeContext'

function App() {
  const [cryptos, setCryptos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCrypto, setSelectedCrypto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currency, setCurrency] = useState('USD')
  const [currentView, setCurrentView] = useState('home') // 'home' or 'trading'
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    fetchCryptos()
    const interval = setInterval(fetchCryptos, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [currency])

  const fetchCryptos = async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.toLowerCase()}&order=market_cap_desc&per_page=100&page=1&sparkline=false`
      )
      setCryptos(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching cryptos:', error)
      setLoading(false)
    }
  }

  const filteredCryptos = cryptos.filter((crypto) =>
    crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCryptoClick = (crypto) => {
    setSelectedCrypto(crypto)
  }

  const handleBack = () => {
    setSelectedCrypto(null)
  }

  if (selectedCrypto) {
    return <CryptoDetail crypto={selectedCrypto} onBack={handleBack} currency={currency} />
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="logo" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>CryptoVerse</h1>
          <nav className="nav">
            <a 
              href="#" 
              className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setCurrentView('home')
              }}
            >
              Home
            </a>
            <a 
              href="#" 
              className={`nav-link ${currentView === 'trading' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setCurrentView('trading')
              }}
            >
              Trading
            </a>
            <a href="#" className="nav-link">Login</a>
            <select 
              className="currency-select" 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="INR">INR</option>
            </select>
            <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
            <button className="signup-btn">Sign Up</button>
          </nav>
        </div>
      </header>

      {currentView === 'trading' ? (
        <Trading currency={currency} cryptos={cryptos} />
      ) : (
        <main className="main-content">
          <div className="hero-section">
            <h2 className="hero-title">Track Cryptocurrency Prices</h2>
            <p className="hero-subtitle">
              Stay updated with real-time cryptocurrency prices and track your portfolio.
            </p>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search crypto.."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="data-attribution">
              Data provided by <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">CoinGecko</a>
            </p>
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <CryptoTable 
              cryptos={filteredCryptos} 
              onCryptoClick={handleCryptoClick}
              currency={currency}
            />
          )}
        </main>
      )}
    </div>
  )
}

export default App
