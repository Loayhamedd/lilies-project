import React, { createContext, useState, useContext, useEffect } from 'react';
import { getBoxes, getBox } from '../api/boxes';

const BoxContext = createContext();

export const useBoxes = () => {
  const context = useContext(BoxContext);
  if (!context) throw new Error('useBoxes must be used within BoxProvider');
  return context;
};

export const BoxProvider = ({ children }) => {
  const [boxes, setBoxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBoxes();
  }, []);

  const loadBoxes = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getBoxes();
      console.log('بيانات البوكسات من Strapi:', result);
      
      if (result.success) {
        setBoxes(result.data);
      } else {
        setError(result.error || 'فشل تحميل البوكسات');
      }
    } catch (err) {
      console.error('خطأ في تحميل البوكسات:', err);
      setError('فشل تحميل البوكسات');
    } finally {
      setLoading(false);
    }
  };

  const getBoxById = async (id) => {
    // ابحث في الحالة المحلية أولاً
    const localBox = boxes.find(box => box.id === parseInt(id) || box.documentId === id);
    if (localBox) return localBox;
    
    // إذا لم يوجد، ابحث من API
    const result = await getBox(id);
    return result.success ? result.data : null;
  };

  const refreshBoxes = () => {
    loadBoxes();
  };

  return (
    <BoxContext.Provider value={{ 
      boxes, 
      loading, 
      error,
      getBoxById,
      refreshBoxes 
    }}>
      {children}
    </BoxContext.Provider>
  );
};