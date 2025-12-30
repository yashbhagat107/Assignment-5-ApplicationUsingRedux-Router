import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/Slices';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container">
      <h2>Your Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Go Shopping</Link></p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <img src={item.img} alt={item.name} width="60" style={{borderRadius: '5px'}} />
                <div>
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                </div>
              </div>

              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <button 
                  onClick={() => dispatch(decreaseQuantity(item.id))} 
                  className="btn-qty"
                > - </button>
                
                <span style={{fontWeight: 'bold'}}>{item.quantity}</span>
                
                <button 
                  onClick={() => dispatch(increaseQuantity(item.id))} 
                  className="btn-qty"
                > + </button>
              </div>

              <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                <strong>${item.price * item.quantity}</strong>
                <button onClick={() => dispatch(removeFromCart(item.id))} className="btn-remove">Remove</button>
              </div>

            </div>
          ))}

          <hr />
          <h3>Grand Total: ${total}</h3>
          
          <button onClick={() => navigate('/payment')} className="btn-pay">
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;