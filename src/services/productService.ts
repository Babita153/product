import { API_URL, LIMIT } from "@/constants/api";

export const fetchProductsApi = async (skip = 0,category = 'all') => {
  const url = category === 'all'
      ? `${API_URL}?limit=${LIMIT}&skip=${skip}`
      : `${API_URL}/category/${encodeURIComponent(category)}?limit=${LIMIT}&skip=${skip}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
};