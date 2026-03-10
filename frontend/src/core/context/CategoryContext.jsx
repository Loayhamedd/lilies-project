import React, { createContext, useState, useContext, useEffect } from 'react';

// الفئات الافتراضية
const defaultCategories = [
  {
    id: 1,
    name: 'Skincare',
    arabicName: 'العناية بالبشرة',
    productsCount: 45,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca0e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    description: 'منتجات العناية بالبشرة'
  },
  {
    id: 2,
    name: 'Makeup',
    arabicName: 'المكياج',
    productsCount: 38,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    description: 'منتجات المكياج'
  },
  {
    id: 3,
    name: 'Tools',
    arabicName: 'الأدوات',
    productsCount: 22,
    image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    description: 'أدوات المكياج والعناية'
  },
  {
    id: 4,
    name: 'Equipment',
    arabicName: 'معدات تجميل',
    productsCount: 15,
    image: 'https://images.unsplash.com/photo-1570179539642-a0cd9eea5d9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    description: 'معدات تجميل احترافية'
  }
];

const CategoryContext = createContext();

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return context;
};

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('categories');
    return saved ? JSON.parse(saved) : defaultCategories;
  });

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  // إضافة فئة جديدة
  const addCategory = (categoryData) => {
    const newCategory = {
      id: Date.now(),
      ...categoryData,
      productsCount: 0
    };
    setCategories(prev => [...prev, newCategory]);
    return newCategory;
  };

  // تعديل فئة
  const updateCategory = (id, updatedData) => {
    setCategories(prev => 
      prev.map(cat => cat.id === id ? { ...cat, ...updatedData } : cat)
    );
  };

  // حذف فئة
  const deleteCategory = (id) => {
    setCategories(prev => prev.filter(cat => cat.id !== id));
  };

  // الحصول على فئة بواسطة ID
  const getCategoryById = (id) => {
    return categories.find(cat => cat.id === parseInt(id));
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        getCategoryById
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};