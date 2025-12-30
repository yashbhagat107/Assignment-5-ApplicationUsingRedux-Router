import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/Slices';

const Payment = () => {
  const cartItems = useSelector((state) => state.cart);
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    
    dispatch(clearCart());
    
    alert("Payment Successful!");
    
    navigate('/');
  };

  return (
    <div className="container">
      <h2>Payment Page</h2>
      
      <Link to="/cart" className="back-link">← Back to Cart</Link>

      <div className="payment-summary">
        <h3>Order Summary</h3>
        <ul style={{listStyle: 'none', padding: 0}}>
            {cartItems.map(item => (
                <li key={item.id} style={{display:'flex', justifyContent:'space-between', marginBottom:'5px'}}>
                    <span>{item.name} (x{item.quantity})</span>
                    <span>${item.price * item.quantity}</span>
                </li>
            ))}
        </ul>
        <hr/>
        <p style={{fontSize: '1.2rem'}}>Total Amount: <strong>${total}</strong></p>
      </div>

      <form onSubmit={handlePayment} className="payment-form">
        <h3>Enter Credit Card Details</h3>
        <input type="text" placeholder="Card Number (1234 5678...)" required className="input-field" />
        <div style={{display: 'flex', gap: '10px'}}>
           <input type="text" placeholder="MM/YY" required className="input-field" />
           <input type="text" placeholder="CVV" required className="input-field" />
        </div>
        <button type="submit" className="btn-pay" style={{width: '100%'}}>Pay Now</button>
      </form>
    </div>
  );
};

export default Payment;