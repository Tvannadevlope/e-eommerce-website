// src/api/productService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:1337/api'; // change this if deployed

// Fetch all products
export const getAllProducts = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/products?populate=*`);
    return res.data.data;
  } catch (error) {
    console.error("❌ Error fetching all products:", error);
    return [];
  }
};

// Fetch a single product by ID
export const getProductById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/products/${id}?populate=*`);
    return res.data.data;
  } catch (error) {
    console.error(`❌ Error fetching product with ID ${id}:`, error);
    return null;
  }
};

// Fetch products filtered by category (e.g., men, women, kid)
export const getProductsByCategory = async (category) => {
  try {
    const res = await axios.get(`${BASE_URL}/products?filters[category][$eq]=${category}&populate=*`);
    return res.data.data;
  } catch (error) {
    console.error(`❌ Error fetching products by category "${category}":`, error);
    return [];
  }
};
