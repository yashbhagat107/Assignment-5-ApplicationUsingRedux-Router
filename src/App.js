import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/Store';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Payment from './components/Payment';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<ProductList />} />
            
            <Route path="/cart" element={<Cart />} />
            
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;