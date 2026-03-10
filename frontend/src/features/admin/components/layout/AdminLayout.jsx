import { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { useAdminAuth } from '../../../../core/context/AdminAuthContext';

const AdminLayout = () => {
  const { isAdminLoggedIn } = useAdminAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  if (!isAdminLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 ${
      isDarkMode ? 'dark' : ''
    }`}>
      <AdminSidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <div className={`transition-all duration-300 ${
        isCollapsed ? 'pr-20' : 'pr-72'
      }`}>
        <AdminHeader 
          toggleSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />

        <main className="p-6 mt-20">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ✅ إخفاء أيقونات التواصل الاجتماعي في لوحة التحكم */}
      <style jsx>{`
        .fixed.bottom-6.left-6.flex.flex-col.space-y-4.z-50 {
          display: none !important;
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;