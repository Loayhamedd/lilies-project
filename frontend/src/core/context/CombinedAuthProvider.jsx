import React, { createContext, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useAdminAuth } from './AdminAuthContext';

const CombinedAuthContext = createContext();

export const useCombinedAuth = () => {
  const context = useContext(CombinedAuthContext);
  if (!context) {
    throw new Error('useCombinedAuth must be used within a CombinedAuthProvider');
  }
  return context;
};

export const CombinedAuthProvider = ({ children }) => {
  const { isLoggedIn, user, logout } = useAuth();
  const { isAdminLoggedIn, admin, adminLogout } = useAdminAuth();

  // التأكد من عدم وجود تداخل بين الجلسات
  useEffect(() => {
    // إذا كان الأدمن مسجل الدخول، تأكد من تسجيل خروج العميل العادي
    if (isAdminLoggedIn && isLoggedIn) {
      console.log('تداخل في الجلسات - تسجيل خروج العميل العادي');
      logout();
    }
    
    // إذا كان العميل العادي مسجل الدخول، تأكد من تسجيل خروج الأدمن
    if (isLoggedIn && isAdminLoggedIn) {
      console.log('تداخل في الجلسات - تسجيل خروج الأدمن');
      adminLogout();
    }
  }, [isAdminLoggedIn, isLoggedIn, logout, adminLogout]);

  // تحديد نوع المستخدم الحالي
  const currentUserType = isAdminLoggedIn ? 'admin' : (isLoggedIn ? 'user' : 'guest');

  return (
    <CombinedAuthContext.Provider
      value={{
        currentUserType,
        isAdminLoggedIn,
        isLoggedIn,
        admin,
        user,
        isAuthenticated: isAdminLoggedIn || isLoggedIn,
      }}
    >
      {children}
    </CombinedAuthContext.Provider>
  );
};