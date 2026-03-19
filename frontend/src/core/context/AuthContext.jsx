import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // التحقق من المستخدم عند تحميل الصفحة
  useEffect(() => {
    const checkUser = () => {
      try {
        // نستخدم 'user' من api/auth.js وليس 'user_data'
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        
        if (token && savedUser) {
          const userData = JSON.parse(savedUser);
          setIsLoggedIn(true);
          setUser(userData);
        } else {
          // إذا كان في بيانات قديمة من 'user_data' ننقلها
          const oldUserData = localStorage.getItem('user_data');
          if (oldUserData) {
            try {
              const parsed = JSON.parse(oldUserData);
              if (parsed.data) {
                localStorage.setItem('user', JSON.stringify(parsed.data));
                setIsLoggedIn(true);
                setUser(parsed.data);
              }
              localStorage.removeItem('user_data'); // مسح القديم
            } catch (e) {
              console.warn('خطأ في تحويل البيانات القديمة');
            }
          }
        }
      } catch (error) {
        console.error('خطأ في التحقق من المستخدم:', error);
        // إذا كان فيه خطأ، نمسح البيانات
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('user_data');
      } finally {
        setLoading(false);
      }
    };
    
    checkUser();
  }, []);

  const login = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    // userData بالفعل محفوظ في localStorage بواسطة api/login
  };

  const logout = () => {
    // مسح كل البيانات
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_data');
    localStorage.removeItem('cart');
    
    setIsLoggedIn(false);
    setUser(null);
    
    console.log('👋 تسجيل خروج من AuthContext');
  };

  // دالة تحديث المستخدم
  const updateUser = (newUserData) => {
    setUser(newUserData);
    localStorage.setItem('user', JSON.stringify(newUserData));
  };

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      user, 
      login, 
      logout, 
      updateUser,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};