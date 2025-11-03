import React, { useState } from 'react';
import "./currency.css";

  const exchangeRates = {
  USD: 1,
  INR: 83.5,
  EUR: 0.91,
  GBP: 0.79,
  JPY: 134.2,
  AUD: 1.49,
  CAD: 1.37,
  CNY: 6.97,
};

const currencyList = Object.keys(exchangeRates);

function CurrencyPage()  {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [convertedAmount, setConvertedAmount] = useState(null);

  const handleConvert = () => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      alert('Please enter a valid positive amount');
      return;
    }
    const amountInUSD = amt / exchangeRates[fromCurrency];
    const result = amountInUSD * exchangeRates[toCurrency];
    setConvertedAmount(result.toFixed(2));
  };

  return (
    <div className='full'>
    <div className="converter-container">
      <h2 className="converter-title">Currency Converter</h2>

      <div className="input-group">
        <label>Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </div>

      <div className="currency-selectors">
        <div className="input-group">
          <label>From:</label>
          <select
            value={fromCurrency}
            onChange={e => setFromCurrency(e.target.value)}
          >
            {currencyList.map(curr => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label>To:</label>
          <select
            value={toCurrency}
            onChange={e => setToCurrency(e.target.value)}
          >
            {currencyList.map(curr => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>
      </div>

      <button className="btn-convert" onClick={handleConvert}>
        Convert
      </button>

      {convertedAmount !== null && (
        <div className="result">
          {amount} {fromCurrency} = <strong>{convertedAmount} {toCurrency}</strong>
        </div>
      )}
    </div>
    </div>
  );
}

export default CurrencyPage;
