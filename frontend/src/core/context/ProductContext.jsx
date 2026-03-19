import React, { createContext, useState, useContext, useEffect } from 'react';
import { getProducts, getProduct } from '../api/products';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within ProductProvider');
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getProducts();
      console.log('بيانات من Strapi:', result);
      
      if (result.success) {
        setProducts(result.data);
      } else {
        setError(result.error || 'فشل تحميل المنتجات');
      }
    } catch (err) {
      console.error('خطأ في تحميل المنتجات:', err);
      setError('فشل تحميل المنتجات');
    } finally {
      setLoading(false);
    }
  };

  const getProductById = async (id) => {
    // ابحث في الحالة المحلية أولاً
    const localProduct = products.find(p => p.id === parseInt(id) || p.documentId === id);
    if (localProduct) return localProduct;
    
    // إذا لم يوجد، ابحث من API
    const result = await getProduct(id);
    return result.success ? result.data : null;
  };

  const refreshProducts = () => {
    loadProducts();
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      loading, 
      error,
      getProductById,
      refreshProducts 
    }}>
      {children}
    </ProductContext.Provider>
  );
};