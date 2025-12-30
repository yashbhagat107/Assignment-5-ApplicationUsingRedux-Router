import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/Slices';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: qty }));
    setQty(1);
  };

  return (
    <div className="card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '10px 0' }}>
        <button 
          className="btn-qty" 
          onClick={() => setQty(q => (q > 1 ? q - 1 : 1))}
        > - </button>
        
        <span style={{ fontWeight: 'bold' }}>{qty}</span>
        
        <button 
          className="btn-qty" 
          onClick={() => setQty(q => q + 1)}
        > + </button>
      </div>

      <button onClick={handleAddToCart} className="btn-add">
        Add to Cart
      </button>
    </div>
  );
};

const ProductList = () => {
  const searchQuery = useSelector((state) => state.products.searchQuery);

  const products = [
    { id: 1, name: "Nike Air Max", price: 120, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 2, name: "Adidas Ultraboost", price: 140, img: "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?w=500" },
    { id: 3, name: "Puma Running", price: 90, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500" },
    { id: 4, name: "Reebok Classic", price: 85, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500" },
    { id: 5, name: "New Balance", price: 110, img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500" },
    { id: 6, name: "Vans Old Skool", price: 60, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
  ];

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="product-grid">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;