// src/api/products.js
import axios from 'axios';
import API_URL from './config';

export const fetchProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/products?populate=*`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/products/${id}?populate=*`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};