import { createSlice } from '@reduxjs/toolkit';
import { products as sampleProducts } from '../data/products';

const legacySampleImages = new Set([
  '/mithai-1.svg',
  '/mithai-2.svg',
  '/mithai-3.svg',
  '/mithai-4.svg',
  '/images/mithai-nuts.jpg',
  '/images/laddu.jpg',
  '/images/traditional-sweets.jpg',
  '/images/imarti.jpg',
]);
const sampleImagesByName = new Map(sampleProducts.map(({ name, image }) => [name, image]));

const initialItems = (() => {
  try {
    const items = JSON.parse(localStorage.getItem('rohtash-cart')) || [];
    if (!Array.isArray(items)) return [];
    return items.map((item) => {
      const sampleImage = sampleImagesByName.get(item.name);
      return legacySampleImages.has(item.image) && sampleImage
        ? { ...item, image: sampleImage }
        : item;
    });
  } catch {
    return [];
  }
})();

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: initialItems },
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      if (Number.isFinite(item.stock) && item.stock < 1) return;
      const existing = state.items.find((entry) => entry.id === item.id && entry.weight === item.weight);
      if (existing) {
        const stock = Number.isFinite(item.stock) ? item.stock : existing.stock;
        existing.quantity += item.quantity;
        if (Number.isFinite(stock)) existing.quantity = Math.min(stock, existing.quantity);
      } else {
        const quantity = Number.isFinite(item.stock) ? Math.min(item.stock, item.quantity) : item.quantity;
        state.items.push({ ...item, quantity });
      }
    },
    updateQuantity(state, action) {
      const existing = state.items.find((entry) => entry.id === action.payload.id && entry.weight === action.payload.weight);
      if (existing) {
        const quantity = Math.max(1, action.payload.quantity);
        existing.quantity = existing.stock ? Math.min(existing.stock, quantity) : quantity;
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((entry) => !(entry.id === action.payload.id && entry.weight === action.payload.weight));
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
