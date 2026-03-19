import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

// Hook مخصص لاستخدام العربة
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // تحميل العربة من localStorage عند بدء التطبيق
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('خطأ في تحميل العربة:', error);
      return [];
    }
  });

  // حفظ العربة في localStorage عند كل تغيير
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('خطأ في حفظ العربة:', error);
    }
  }, [cartItems]);

  // إضافة منتج إلى العربة
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      // التحقق إذا كان المنتج موجود 
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // إذا كان موجوداً، نزيد الكمية
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // إذا لم يكن موجوداً، نضيفه جديد
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  // إزالة منتج من العربة
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // تحديث كمية منتج
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // زيادة الكمية
  const increaseQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // إنقاص الكمية
  const decreaseQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // تفريغ العربة - نسخة معدلة مع console.log
  const clearCart = () => {
    console.log('🧹 تفريغ السلة...');
    setCartItems([]);
    // تأكد من مسح localStorage أيضاً
    localStorage.removeItem('cart');
    console.log('✅ تم تفريغ السلة');
  };

  // حساب العدد الإجمالي للعناصر
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // حساب المجموع الفرعي
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // حساب إجمالي الخصم
  const totalDiscount = cartItems.reduce((sum, item) => {
    if (item.oldPrice) {
      return sum + ((item.oldPrice - item.price) * item.quantity);
    }
    return sum;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        totalDiscount,
        addToCart,
        removeFromCart,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};