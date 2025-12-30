import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery } from '../redux/Slices';
import '../App.css';

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">👟 ShoeStore</Link>
      
      <input 
        type="text" 
        placeholder="Search shoes..." 
        className="search-bar"
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      />

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart" className="cart-link">
          Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;