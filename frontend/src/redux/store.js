import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: { cart: cartReducer },
});

store.subscribe(() => {
  try {
    localStorage.setItem('rohtash-cart', JSON.stringify(store.getState().cart.items));
  } catch (error) {
    console.error('Unable to persist cart state:', error);
  }
});
