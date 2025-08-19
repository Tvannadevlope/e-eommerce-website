import React from 'react'
import { useNavigate } from 'react-router-dom';
import './PaymentSuccess.css'; // Optional: Create this file for styling

const PaymentSuccess = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="payment-success-container">
      <div className="payment-success-card">
        <h1>🎉 Payment Successful!</h1>
        <p>Thank you for your purchase.</p>
        <p>Your order has been confirmed and will be processed shortly.</p>
        <button onClick={handleGoHome} className="home-btn">
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
