import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCategories } from '../api/categories';

const CategoryContext = createContext();

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return context;
};

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getCategories();
      console.log('بيانات الفئات من Strapi:', result);
      
      if (result.success) {
        setCategories(result.data);
      } else {
        setError(result.error || 'فشل تحميل الفئات');
      }
    } catch (err) {
      console.error('خطأ في تحميل الفئات:', err);
      setError('فشل تحميل الفئات');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = (id) => {
    return categories.find(cat => cat.id === parseInt(id) || cat.documentId === id);
  };

  const refreshCategories = () => {
    loadCategories();
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        error,
        getCategoryById,
        refreshCategories
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};