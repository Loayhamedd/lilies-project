import React, { createContext, useState, useContext } from 'react';
import { useAuth } from './AuthContext';
import api from '../api/axios';

const CustomBoxContext = createContext();

export const useCustomBox = () => {
  const context = useContext(CustomBoxContext);
  if (!context) throw new Error('useCustomBox must be used within CustomBoxProvider');
  return context;
};

export const CustomBoxProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentDesign, setCurrentDesign] = useState({
    name: '',
    items: [],
    total: 0,
    message: '',
    occasion: ''
  });

  // إضافة منتج للتصميم
  const addItem = (product, quantity = 1) => {
    setCurrentDesign(prev => {
      const existingItem = prev.items.find(item => item.id === product.id);
      
      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
          total: prev.total + (product.price * quantity)
        };
      } else {
        return {
          ...prev,
          items: [...prev.items, { ...product, quantity }],
          total: prev.total + (product.price * quantity)
        };
      }
    });
  };

  // إزالة منتج من التصميم
  const removeItem = (productId) => {
    setCurrentDesign(prev => {
      const item = prev.items.find(i => i.id === productId);
      return {
        ...prev,
        items: prev.items.filter(item => item.id !== productId),
        total: prev.total - (item.price * item.quantity)
      };
    });
  };

  // تحديث كمية منتج
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeItem(productId);
      return;
    }

    setCurrentDesign(prev => {
      const item = prev.items.find(i => i.id === productId);
      const oldTotal = item.price * item.quantity;
      const newTotal = item.price * quantity;
      
      return {
        ...prev,
        items: prev.items.map(item =>
          item.id === productId ? { ...item, quantity } : item
        ),
        total: prev.total - oldTotal + newTotal
      };
    });
  };

  // إعادة تعيين التصميم
  const resetDesign = () => {
    setCurrentDesign({
      name: '',
      items: [],
      total: 0,
      message: '',
      occasion: ''
    });
  };

  // حفظ التصميم في localStorage
  const saveDesignLocally = () => {
    localStorage.setItem('customBoxDesign', JSON.stringify(currentDesign));
    return { success: true };
  };

  // تحميل التصميم من localStorage
  const loadDesignFromLocal = () => {
    const saved = localStorage.getItem('customBoxDesign');
    if (saved) {
      setCurrentDesign(JSON.parse(saved));
      return { success: true };
    }
    return { success: false };
  };

  // حفظ التصميم في Strapi
  const saveDesignToStrapi = async () => {
    if (!isLoggedIn || !user?.id) {
      return { success: false, error: 'يجب تسجيل الدخول أولاً' };
    }

    setLoading(true);
    setError(null);

    try {
      const designData = {
        data: {
          users_permissions_user: user.id,
          name: currentDesign.name || 'تصميم جديد',
          items: currentDesign.items,
          total: currentDesign.total,
          message: currentDesign.message,
          occasion: currentDesign.occasion,
          designStatus: 'saved',
          createdAt: new Date().toISOString()
        }
      };

      const response = await api.post('/custom-boxes', designData);
      
      setLoading(false);
      return { success: true, data: response.data.data };
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error?.message || 'فشل حفظ التصميم');
      return { success: false, error: err.response?.data?.error?.message || 'فشل حفظ التصميم' };
    }
  };

  // تحويل التصميم إلى طلب - بدون user (الطريقة الثانية)
  const convertToOrder = async (shippingAddress) => {
    console.log('🔍 user object:', user);
    console.log('🔍 user.id:', user?.id);
    
    if (!isLoggedIn || !user?.id) {
      return { success: false, error: 'يجب تسجيل الدخول أولاً' };
    }

    if (currentDesign.items.length === 0) {
      return { success: false, error: 'التصميم فارغ' };
    }

    setLoading(true);

    try {
      const orderData = {
        data: {
          // ❌ تم إزالة حقل user تماماً
          items: currentDesign.items.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image
          })),
          total: currentDesign.total,
          orderStatus: 'pending',
          paymentStatus: 'unpaid',
          shippingAddress: {
            ...shippingAddress,
            userId: user?.id, // نحتفظ بـ userId في shippingAddress
            isCustomBox: true,
            customBoxName: currentDesign.name,
            customBoxMessage: currentDesign.message,
            customBoxOccasion: currentDesign.occasion
          },
          orderDate: new Date().toISOString()
        }
      };

      console.log('📤 بيانات طلب البوكس المخصص (بدون user):', JSON.stringify(orderData, null, 2));

      const response = await api.post('/orders', orderData);
      
      setLoading(false);
      return { success: true, data: response.data.data };
    } catch (err) {
      setLoading(false);
      console.error('❌ خطأ في إنشاء الطلب:', err.response?.data || err);
      return { success: false, error: err.response?.data?.error?.message || 'فشل إنشاء الطلب' };
    }
  };

  return (
    <CustomBoxContext.Provider
      value={{
        currentDesign,
        loading,
        error,
        addItem,
        removeItem,
        updateQuantity,
        resetDesign,
        saveDesignLocally,
        loadDesignFromLocal,
        saveDesignToStrapi,
        convertToOrder
      }}
    >
      {children}
    </CustomBoxContext.Provider>
  );
};