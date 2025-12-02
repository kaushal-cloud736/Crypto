import { useState, useEffect } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './CryptoDetail.css'
import { useTheme } from '../contexts/ThemeContext'

function CryptoDetail({ crypto, onBack, currency }) {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('7')
  const { theme, toggleTheme } = useTheme()
  
  // Get theme colors for chart
  const getChartColors = () => {
    if (theme === 'light') {
      return {
        grid: '#e5e5e5',
        text: '#666666',
        tooltipBg: '#ffffff',
        tooltipBorder: '#e5e5e5',
        tooltipText: '#1a1a1a'
      }
    }
    return {
      grid: '#333333',
      text: '#888888',
      tooltipBg: '#1a1a1a',
      tooltipBorder: '#333333',
      tooltipText: '#ffffff'
    }
  }
  
  const chartColors = getChartColors()

  useEffect(() => {
    fetchChartData()
  }, [crypto.id, timeRange, currency])

  const fetchChartData = async () => {
    try {
      setLoading(true)
      const days = timeRange === '1' ? 1 : timeRange === '7' ? 7 : timeRange === '30' ? 30 : 365
      const response = await axios.get(
        `https://api.coingecko.com/api/v3/coins/${crypto.id}/market_chart?vs_currency=${currency.toLowerCase()}&days=${days}`
      )
      
      const prices = response.data.prices.map(([timestamp, price]) => ({
        time: new Date(timestamp).toLocaleDateString(),
        price: price,
        timestamp: timestamp
      }))
      
      setChartData(prices)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching chart data:', error)
      setLoading(false)
    }
  }

  const formatPrice = (price) => {
    if (price < 0.01) return price.toFixed(6)
    if (price < 1) return price.toFixed(4)
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  const getCurrencySymbol = () => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', INR: '₹' }
    return symbols[currency] || '$'
  }

  return (
    <div className="crypto-detail">
      <header className="detail-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <h1 className="detail-title">{crypto.name} ({crypto.symbol.toUpperCase()})</h1>
        <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} style={{ marginLeft: 'auto' }}>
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
      </header>

      <div className="detail-content">
        <div className="crypto-info-card">
          <div className="crypto-header-info">
            <img src={crypto.image} alt={crypto.name} className="detail-crypto-image" />
            <div className="crypto-price-info">
              <h2 className="current-price">
                {getCurrencySymbol()}{formatPrice(crypto.current_price)}
              </h2>
              <span className={`price-change ${crypto.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}`}>
                {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                {crypto.price_change_percentage_24h.toFixed(2)}% (24h)
              </span>
            </div>
          </div>
          
          <div className="crypto-stats">
            <div className="stat-item">
              <span className="stat-label">Market Cap</span>
              <span className="stat-value">
                {getCurrencySymbol()}{crypto.market_cap.toLocaleString()}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Volume (24h)</span>
              <span className="stat-value">
                {getCurrencySymbol()}{crypto.total_volume.toLocaleString()}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Circulating Supply</span>
              <span className="stat-value">
                {crypto.circulating_supply?.toLocaleString()} {crypto.symbol.toUpperCase()}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Rank</span>
              <span className="stat-value">#{crypto.market_cap_rank}</span>
            </div>
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3>Price Chart</h3>
            <div className="time-range-selector">
              <button 
                className={timeRange === '1' ? 'active' : ''}
                onClick={() => setTimeRange('1')}
              >
                24H
              </button>
              <button 
                className={timeRange === '7' ? 'active' : ''}
                onClick={() => setTimeRange('7')}
              >
                7D
              </button>
              <button 
                className={timeRange === '30' ? 'active' : ''}
                onClick={() => setTimeRange('30')}
              >
                30D
              </button>
              <button 
                className={timeRange === '365' ? 'active' : ''}
                onClick={() => setTimeRange('365')}
              >
                1Y
              </button>
            </div>
          </div>
          
          {loading ? (
            <div className="chart-loading">Loading chart data...</div>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis 
                  dataKey="time" 
                  stroke={chartColors.text}
                  tick={{ fill: chartColors.text }}
                />
                <YAxis 
                  stroke={chartColors.text}
                  tick={{ fill: chartColors.text }}
                  domain={['auto', 'auto']}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: chartColors.tooltipBg, 
                    border: `1px solid ${chartColors.tooltipBorder}`,
                    borderRadius: '8px',
                    color: chartColors.tooltipText
                  }}
                  formatter={(value) => `${getCurrencySymbol()}${formatPrice(value)}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}

export default CryptoDetail

