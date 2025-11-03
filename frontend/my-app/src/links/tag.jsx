import React, { useState } from 'react';
import './tag.css'; 

function TagPage() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  const calculateDiscount = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);

    if (isNaN(p) || isNaN(d) || p < 0 || d < 0 || d > 100) {
      alert('Please enter valid positive numbers. Discount should be between 0 and 100.');
      return;
    }

    const discountedPrice = p - (p * d) / 100;
    setFinalPrice(discountedPrice.toFixed(2));
  };

  return (
    <div className="full">
      <div className="discount-container">
        <h3 className="discount-title">Discount Calculator</h3>

        <div className="input-group">
          <label>Original Price (₹):</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        <div className="input-group">
          <label>Discount (%):</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="Enter discount"
          />
        </div>

        <button className="btn-calc" onClick={calculateDiscount}>
          Calculate
        </button>

        {finalPrice !== null && (
          <div className="result">
            <span className="final-price">Final Price: ₹{finalPrice}</span>
            <span className="discount-tag">{discount}% OFF</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default TagPage;
