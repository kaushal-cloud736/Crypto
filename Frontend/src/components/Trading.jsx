import { useState, useEffect } from 'react'
import axios from 'axios'
import './Trading.css'
import { useTheme } from '../contexts/ThemeContext'

function Trading({ currency, cryptos }) {
  const { theme, toggleTheme } = useTheme()
  const [buyCoin, setBuyCoin] = useState('')
  const [buyAmount, setBuyAmount] = useState('56645')
  const [buyQuantity, setBuyQuantity] = useState('0.00')
  
  const [sellCoin, setSellCoin] = useState('')
  const [sellQuantity, setSellQuantity] = useState('0.00')
  const [sellValue, setSellValue] = useState('0.00')

  const getCurrencySymbol = () => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', INR: '₹' }
    return symbols[currency] || '$'
  }

  // Calculate quantity when amount changes (Buy section)
  useEffect(() => {
    if (buyCoin && buyAmount) {
      const selectedCrypto = cryptos.find(c => c.id === buyCoin)
      if (selectedCrypto && selectedCrypto.current_price) {
        const quantity = parseFloat(buyAmount) / selectedCrypto.current_price
        setBuyQuantity(quantity.toFixed(6))
      }
    }
  }, [buyCoin, buyAmount, cryptos])

  // Calculate value when quantity changes (Sell section)
  useEffect(() => {
    if (sellCoin && sellQuantity) {
      const selectedCrypto = cryptos.find(c => c.id === sellCoin)
      if (selectedCrypto && selectedCrypto.current_price) {
        const value = parseFloat(sellQuantity) * selectedCrypto.current_price
        setSellValue(value.toFixed(2))
      }
    }
  }, [sellCoin, sellQuantity, cryptos])

  const handleBuyNow = (e) => {
    e.preventDefault()
    // UI only - no backend functionality
    alert('Buy functionality - UI only (no backend)')
  }

  const handleSellNow = (e) => {
    e.preventDefault()
    // UI only - no backend functionality
    alert('Sell functionality - UI only (no backend)')
  }

  return (
    <div className="trading-page">
      <div className="trading-header">
        <h1 className="trading-title">Trade Cryptocurrencies</h1>
        <p className="trading-subtitle">Buy and sell your favorite digital assets</p>
      </div>

      <div className="trading-container">
        {/* Buy Crypto Section */}
        <div className="trading-card buy-card">
          <h2 className="card-title">Buy Crypto</h2>
          <form onSubmit={handleBuyNow} className="trading-form">
            <div className="form-group">
              <label htmlFor="buy-coin">Select Coin</label>
              <div className="select-wrapper">
                <select
                  id="buy-coin"
                  value={buyCoin}
                  onChange={(e) => setBuyCoin(e.target.value)}
                  className="form-select"
                >
                  <option value="">Choose cryptocurrency</option>
                  {cryptos.map((crypto) => (
                    <option key={crypto.id} value={crypto.id}>
                      {crypto.name} ({crypto.symbol.toUpperCase()})
                    </option>
                  ))}
                </select>
                <svg className="select-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="buy-amount">Amount ({currency})</label>
              <input
                type="number"
                id="buy-amount"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
                className="form-input"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="buy-quantity">Quantity</label>
              <input
                type="text"
                id="buy-quantity"
                value={buyQuantity}
                readOnly
                className="form-input"
                placeholder="0.00"
              />
            </div>

            <button type="submit" className="buy-btn">
              Buy Now
            </button>
          </form>
        </div>

        {/* Sell Crypto Section */}
        <div className="trading-card sell-card">
          <h2 className="card-title">Sell Crypto</h2>
          <form onSubmit={handleSellNow} className="trading-form">
            <div className="form-group">
              <label htmlFor="sell-coin">Select Coin</label>
              <div className="select-wrapper">
                <select
                  id="sell-coin"
                  value={sellCoin}
                  onChange={(e) => setSellCoin(e.target.value)}
                  className="form-select"
                >
                  <option value="">Choose cryptocurrency</option>
                  {cryptos.map((crypto) => (
                    <option key={crypto.id} value={crypto.id}>
                      {crypto.name} ({crypto.symbol.toUpperCase()})
                    </option>
                  ))}
                </select>
                <svg className="select-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sell-quantity">Quantity</label>
              <input
                type="number"
                id="sell-quantity"
                value={sellQuantity}
                onChange={(e) => setSellQuantity(e.target.value)}
                className="form-input"
                placeholder="0.00"
                step="0.000001"
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="sell-value">Value ({currency})</label>
              <input
                type="text"
                id="sell-value"
                value={sellValue}
                readOnly
                className="form-input"
                placeholder="0.00"
              />
            </div>

            <button type="submit" className="sell-btn">
              Sell Now
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Trading

