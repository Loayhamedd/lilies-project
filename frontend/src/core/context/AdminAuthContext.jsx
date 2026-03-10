import React, { createContext, useState, useContext, useEffect } from 'react';

const AdminAuthContext = createContext();

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

export const AdminAuthProvider = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved).isLoggedIn : false;
  });

  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved).data : null;
  });

  const adminLogin = (email, password) => {
    if (email === 'admin@lilies.com' && password === 'admin123') {
      const adminData = {
        id: 1,
        name: 'مدير الموقع',
        email: 'admin@lilies.com',
        role: 'admin'
      };
      localStorage.setItem('admin_user', JSON.stringify({
        isLoggedIn: true,
        data: adminData
      }));
      setIsAdminLoggedIn(true);
      setAdmin(adminData);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    localStorage.removeItem('admin_user');
    setIsAdminLoggedIn(false);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ isAdminLoggedIn, admin, adminLogin, adminLogout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};