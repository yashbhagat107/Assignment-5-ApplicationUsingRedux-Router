import { configureStore } from '@reduxjs/toolkit';
import { productReducer, cartReducer } from './Slices';

const Store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
  },
});

export default Store;