import { useCallback, useEffect, useState } from 'react';

import { LIMIT } from '../constants/api';
import {addToWishlist,appendProducts,removeFromWishlist,setProducts,} from '../redux/productSlice';
import { fetchProductsApi } from '../services';
import { useAppDispatch, useAppSelector} from './index';

export const useProducts = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.products.products);
  const wishlist = useAppSelector(state => state.products.wishlist);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');

  const totalPages = Math.ceil(totalProducts / LIMIT);

  const fetchProducts = useCallback(async (page = 1,category = selectedCategory,) => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchProductsApi((page - 1) * LIMIT, category);

      dispatch(setProducts(data.products));
      setTotalProducts(data.total);
      setCurrentPage(page);
    } catch {
      setError('Failed to fetch products.');
    } finally {
      setLoading(false);
    }
  }, [dispatch, selectedCategory]);

  useEffect(() => {
    setSearchText('');
    fetchProducts(1, selectedCategory);
  }, [fetchProducts, selectedCategory]);

  const handleLoadMore = useCallback(async () => {
    if (loading || currentPage >= totalPages) return;

    try {
      setLoading(true);
      setError(null);

      const nextPage = currentPage + 1;
      const data = await fetchProductsApi((nextPage - 1) * LIMIT,selectedCategory,);

      dispatch(appendProducts(data.products));
      setCurrentPage(nextPage);
      setTotalProducts(data.total);
    } catch {
      setError('Failed to load more products.');
    } finally {
      setLoading(false);
    }
  }, [dispatch, loading, currentPage, totalPages, selectedCategory]);

  const handlePageChange = useCallback((page: number) => {
    if (loading || page < 1 || page > totalPages) return;
    fetchProducts(page, selectedCategory);
  }, [loading, totalPages, fetchProducts, selectedCategory]);

  const filteredProducts = products.filter(product =>
    product.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())
  );

  const handleToggleWishlist = useCallback((id: number) => {
    if (wishlist.includes(id)) {
      dispatch(removeFromWishlist(id));
    } else {
      dispatch(addToWishlist(id));
    }
  }, [wishlist, dispatch]);

  return {
    products: filteredProducts,
    wishlist,
    currentPage,
    totalProducts,
    totalPages,
    searchText,
    setSearchText,
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
    fetchProducts,
    handleToggleWishlist,
    handleLoadMore,
    handlePageChange,
  };
};
