import React, { useContext, useState } from 'react';
import './Payment.css';
import { ShopContext } from '../../Context/ShopContext.jsx';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const { getTotalCartAmount, clearCart } = useContext(ShopContext);
  const subtotal = getTotalCartAmount();
  const shippingFee = 0;
  const total = subtotal + shippingFee;

  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState('');

  // ✅ Fix: Define format and handleChange inside component
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '');
    return digits.match(/.{1,4}/g)?.join('-') || '';
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setCardNumber(formatCardNumber(input));
  };

  const handleBack = () => {
    navigate('/');
  };

  const handlePaymentSuccess = (e) => {
    e.preventDefault();
    if (typeof clearCart === 'function') {
      clearCart();
    }
    navigate('/success');
  };

  return (
    <section className="payment-container">
      <h2 className="payment-title">Payment</h2>

      <form className="payment-form" onSubmit={handlePaymentSuccess}>
        <label htmlFor="fullName">Full name (as on card)*</label>
        <input type="text" id="fullName" placeholder="Bonnie Green" required />

        <label htmlFor="cardNumber">Card number*</label>
        <input
          type="text"
          id="cardNumber"
          placeholder="xxxx-xxxx-xxxx-xxxx"
          value={cardNumber}
          onChange={handleChange} // ✅ No more undefined error
          maxLength="19"
          required
        />

        <div className="row">
          <div className="col">
            <label htmlFor="expiration">Expiration*</label>
            <input type="text" id="expiration" placeholder="MM/YY" required />
          </div>
          <div className="col">
            <label htmlFor="cvv">CVV*</label>
            <input type="password" id="cvv" placeholder="•••" required />
          </div>
        </div>

        <div className="button-row">
          <button type="button" className="back-btn" onClick={handleBack}>
            Back
          </button>
          <button type="submit" className="pay-btn">
            Pay Now
          </button>
        </div>
      </form>

      <div className="payment-summary">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row savings">
          <span>Shipping Fee:</span>
          <span>${shippingFee.toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
};

export default Payment;
