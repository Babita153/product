import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { Product } from '../types/product';

type CartItem = {
  product: Product;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state,action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload;

      const existingItem = state.items.find(item => item.product.id === product.id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
    },

    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.product.id === action.payload);
      if (item) item.quantity += 1;
    },

    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.product.id === action.payload);

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(item => item.product.id !== action.payload);
      }
    },

    clearCart: state => {state.items = [];},
  },
});

export const {addToCart,increaseQuantity,decreaseQuantity,clearCart,} = cartSlice.actions;

export default cartSlice.reducer;
