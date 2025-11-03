import React, { useState } from 'react';
import './calculator.css';

const CalculatorPage = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClearLast = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleAllClear = () => {
    setInput('');
    setResult('');
  };

  
  const handleCalculate = () => {
  try {
    const evalResult = eval(input);
    setResult(evalResult);
    setInput(''); // Clear input after calculating
  } catch (error) {
    setResult('Error');
    setInput('');
  }
};


  return (
    <>
    <h2 className="calculator-title">Happy Calculator</h2>
    <div className="calculator-container">
     
      <input
        type="text"
        value={input}
        readOnly
        className="calculator-input"
        placeholder="0"
      />
      <div className="calculator-result">={result}</div>

      <div className="calculator-button-grid">
        <div className="number-pad">
          {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'].map((num, idx) => (
            <button key={idx} onClick={() => handleClick(num)} className="calculator-button">
              {num}
            </button>
          ))}
        </div>

        <div className="operator-pad">
          {['+', '-', '*', '/'].map((op, idx) => (
            <button key={idx} onClick={() => handleClick(op)} className="operator-button">
              {op}
            </button>
          ))}
        </div>

        <div className="action-buttons">
          <button onClick={handleAllClear} className="clear-button all-clear">AC</button>
          <button onClick={handleClearLast} className="clear-button">C</button>
          <button onClick={handleCalculate} className="equal-button">=</button>
        </div>
      </div>
    </div>
    </>
  );
};

export default CalculatorPage;
