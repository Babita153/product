import { useState } from 'react';

import { useAppDispatch, useAppSelector } from './index';
import {addToCart,increaseQuantity,decreaseQuantity,} from '../redux/cartSlice';
import { Product } from '../types/product';
import { sendProductNotification } from '../services';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);

  const [showSuccess, setShowSuccess] = useState(false);
  const [addedProductName, setAddedProductName] = useState('');

  const cartCount = items.reduce((total, item) => total + item.quantity,0);
  const cartTotal = items.reduce((total, item) => total + item.product.price * item.quantity,0);

  const handleAddToCart = (product: Product, quantity = 1) => {
    dispatch(addToCart({ product, quantity }));
    setAddedProductName(product.title);
    setShowSuccess(true);
    sendProductNotification();
  };

  const increase = (id: number) => {dispatch(increaseQuantity(id));};
  const decrease = (id: number) => {dispatch(decreaseQuantity(id));};

  return {
    items,
    cartCount,cartTotal,
    handleAddToCart,
    increase,decrease,
    showSuccess,setShowSuccess,
    addedProductName,
  };
};
