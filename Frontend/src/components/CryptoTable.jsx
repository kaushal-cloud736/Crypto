import './CryptoTable.css'

function CryptoTable({ cryptos, onCryptoClick, currency }) {
  const formatPrice = (price) => {
    if (price < 0.01) return price.toFixed(6)
    if (price < 1) return price.toFixed(4)
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toLocaleString()}`
  }

  const getCurrencySymbol = () => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', INR: '₹' }
    return symbols[currency] || '$'
  }

  return (
    <div className="crypto-table-container">
      <table className="crypto-table">
        <thead>
          <tr>
            <th>RANK</th>
            <th>NAME</th>
            <th>PRICE</th>
            <th>24H %</th>
            <th>MARKET CAP</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {cryptos.map((crypto) => (
            <tr 
              key={crypto.id} 
              className="crypto-row"
              onClick={() => onCryptoClick(crypto)}
            >
              <td className="rank-cell">{crypto.market_cap_rank}</td>
              <td className="name-cell">
                <div className="crypto-name-wrapper">
                  <img 
                    src={crypto.image} 
                    alt={crypto.name}
                    className="crypto-image"
                  />
                  <div className="crypto-name-info">
                    <span className="crypto-name">{crypto.name}</span>
                    <span className="crypto-symbol">{crypto.symbol.toUpperCase()}</span>
                  </div>
                </div>
              </td>
              <td className="price-cell">
                {getCurrencySymbol()}{formatPrice(crypto.current_price)}
              </td>
              <td 
                className={`change-cell ${crypto.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}`}
              >
                {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                {crypto.price_change_percentage_24h.toFixed(2)}%
              </td>
              <td className="market-cap-cell">{formatMarketCap(crypto.market_cap)}</td>
              <td className="action-cell">
                <button 
                  className="action-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    // Handle favorite/star action
                  }}
                >
                  ⭐
                </button>
                <button 
                  className="add-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    // Handle add action
                  }}
                >
                  Add
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CryptoTable

