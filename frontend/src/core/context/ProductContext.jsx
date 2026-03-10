import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchProducts } from '../api/products';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within ProductProvider');
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      console.log('بيانات من Strapi:', data);
      
      // تحويل البيانات بشكل آمن
      const formattedProducts = data.map(item => {
        // التأكد من وجود image بشكل آمن
        let imageUrl = '';
        if (item.image && item.image.url) {
          imageUrl = `http://localhost:1337${item.image.url}`;
        } else if (item.image && item.image.data && item.image.data.attributes) {
          // لو الصورة في شكل تاني
          imageUrl = `http://localhost:1337${item.image.data.attributes.url}`;
        }

        // التأكد من وجود category بشكل آمن
        let categoryName = '';
        if (item.category && item.category.name) {
          categoryName = item.category.name;
        } else if (item.category && item.category.data && item.category.data.attributes) {
          categoryName = item.category.data.attributes.name;
        }

        return {
          id: item.id,
          name: item.name || '',
          price: item.price || 0,
          oldPrice: item.oldPrice || null,
          description: item.description?.[0]?.children?.[0]?.text || '',
          image: imageUrl,
          category: categoryName,
          brand: item.brand || 'LILIES',
          rating: item.rating || 0,
          reviews: item.reviews || 0,
          inStock: item.inStock !== false,
          quantity: item.quantity || 0,
        };
      });
      
      console.log('بعد التحويل:', formattedProducts);
      setProducts(formattedProducts);
    } catch (error) {
      console.error('خطأ في تحميل المنتجات:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProductById = (id) => {
    return products.find(p => p.id === parseInt(id));
  };

  return (
    <ProductContext.Provider value={{ products, loading, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
};