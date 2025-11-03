import React, { useState } from 'react';
import './percentage.css';

function PercentagePage(){
  const [value, setValue] = useState('');
  const [percentage, setPercentage] = useState('');
  const [activeField, setActiveField] = useState('value'); 
  const [result, setResult] = useState(null);

  const handleButtonClick = (digit) => {
    if (digit === 'C') {
      setValue('');
      setPercentage('');
      setResult(null);
      return;
    }

    if (digit === 'DEL') {
      if (activeField === 'value') {
        setValue(value.slice(0, -1));
      } else {
        setPercentage(percentage.slice(0, -1));
      }
      return;
    }

    if (digit === '=') {
      calculate();
      return;
    }

    if (activeField === 'value') {
      setValue(value + digit);
    } else {
      setPercentage(percentage + digit);
    }
  };

  const calculate = () => {
    const v = parseFloat(value);
    const p = parseFloat(percentage);
    if (isNaN(v) || isNaN(p)) {
      alert('Enter valid numbers');
      return;
    }
    const res = (v * p) / 100;
    setResult(res.toFixed(2));
  };

  return (
    <div className="percentage-container">
      <h2 className="title">Percentage Calculator</h2>

      <div className="input-group">
        <label>Value:</label>
        <input
          type="text"
          value={value}
          onFocus={() => setActiveField('value')}
          placeholder="Enter value"
          readOnly
        />
      </div>

      <div className="input-group">
        <label>Percentage (%):</label>
        <input
          type="text"
          value={percentage}
          onFocus={() => setActiveField('percentage')}
          placeholder="Enter percentage"
          readOnly
        />
      </div>

      <div className="dial-pad">
        {['7', '8', '9', 'DEL', 
          '4', '5', '6', 'C', 
          '1', '2', '3', '=', 
          '0', '.',].map((btn, index) => (
          <button key={index} className="dial-btn" onClick={() => handleButtonClick(btn)}>
            {btn}
          </button>
        ))}
      </div>

      {result !== null && (
        <div className="result">
          <p>{percentage}% of {value} is <strong>{result}</strong></p>
        </div>
      )}
    </div>
  );
}

export default PercentagePage;
