import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { Product } from '../types/product';

type ProductState = {
  products: Product[];
  wishlist: number[];
};

const initialState: ProductState = { products: [], wishlist: [], };

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },

    addToWishlist: (state, action: PayloadAction<number>) => {
      if (!state.wishlist.includes(action.payload)) {
        state.wishlist.push(action.payload);
      }
    },

    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.wishlist = state.wishlist.filter(
        id => id !== action.payload
      );
    },

    appendProducts: (state, action: PayloadAction<Product[]>) => {
      action.payload.forEach(product => {
        const alreadyExists = state.products.some(item => item.id === product.id);

        if (!alreadyExists) {
          state.products.push(product);
        }
      });
    },
  },
});

export const { setProducts, addToWishlist, removeFromWishlist, appendProducts } = productSlice.actions;
export default productSlice.reducer;