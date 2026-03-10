import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaTachometerAlt, FaBox, FaGift, FaShoppingCart, 
  FaUsers, FaStar, FaCog, FaSignOutAlt, FaChevronLeft, 
  FaChevronRight, FaTags, FaTicketAlt, FaChartLine, FaBell
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdminAuth } from '../../../../core/context/AdminAuthContext'; // ✅ تم التصحيح
import LilyIcon from '../../../../core/components/ui/LilyIcon'; // ✅ تم التصحيح

const AdminSidebar = ({ isCollapsed, setIsCollapsed, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, adminLogout } = useAdminAuth();

  const menuItems = [
    { path: '/admin', icon: FaTachometerAlt, label: 'لوحة التحكم', badge: null },
    { path: '/admin/products', icon: FaBox, label: 'المنتجات', badge: '156' },
    { path: '/admin/categories', icon: FaTags, label: 'الفئات', badge: '12' },
    { path: '/admin/boxes', icon: FaGift, label: 'البوكسات', badge: '24' },
    { path: '/admin/orders', icon: FaShoppingCart, label: 'الطلبات', badge: '23' },
    { path: '/admin/users', icon: FaUsers, label: 'المستخدمين', badge: '892' },
    { path: '/admin/reviews', icon: FaStar, label: 'التقييمات', badge: '5' },
    { path: '/admin/coupons', icon: FaTicketAlt, label: 'الكوبونات', badge: '8' },
    { path: '/admin/analytics', icon: FaChartLine, label: 'التحليلات', badge: null },
    { path: '/admin/notifications', icon: FaBell, label: 'الإشعارات', badge: '12' },
    { path: '/admin/settings', icon: FaCog, label: 'الإعدادات', badge: null },
  ];

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    adminLogout();
    navigate('/login');
  };

  return (
    <>
      {/* زر فتح القائمة في الموبايل */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-24 right-4 z-40 w-10 h-10 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <FaChevronRight className={`transform transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* القائمة الجانبية - سطح المكتب */}
      <aside className={`hidden lg:flex flex-col bg-white h-screen fixed right-0 top-0 z-50 shadow-2xl border-l border-gray-100 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}>
        {/* شعار الموقع */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-gray-100">
          <div className={`flex items-center gap-2 ${isCollapsed ? 'justify-center w-full' : ''}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-xl blur-md opacity-40"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
            </div>
            {!isCollapsed && (
              <span className="text-xl font-light tracking-wide text-gray-800">LILIES</span>
            )}
          </div>
          
          {/* زر التصغير/التوسيع */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block w-8 h-8 bg-gray-100 rounded-full text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-all"
          >
            {isCollapsed ? <FaChevronRight className="mx-auto" /> : <FaChevronLeft className="mx-auto" />}
          </button>
        </div>

        {/* معلومات الأدمن */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <img 
                src={admin?.avatar || 'https://i.pravatar.cc/150?img=7'} 
                alt={admin?.name}
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-medium text-gray-800">{admin?.name || 'مدير الموقع'}</p>
                <p className="text-xs text-gray-400">{admin?.email || 'admin@lilies.com'}</p>
              </div>
            </div>
          </div>
        )}

        {/* قائمة التنقل */}
        <nav className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-300">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg'
                        : 'text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b]'
                    }`}
                    title={isCollapsed ? item.label : ''}
                  >
                    <div className={`flex items-center ${isCollapsed ? 'justify-center w-full' : 'gap-3'}`}>
                      <Icon size={20} />
                      {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                    </div>
                    {!isCollapsed && item.badge && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* زر تسجيل الخروج */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} w-full px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-500 transition-all`}
            title={isCollapsed ? 'تسجيل الخروج' : ''}
          >
            <FaSignOutAlt size={18} />
            {!isCollapsed && <span className="text-sm font-medium">تسجيل الخروج</span>}
          </button>
        </div>
      </aside>

      {/* القائمة الجانبية - الموبايل */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
              className="lg:hidden fixed top-0 left-0 w-72 h-full bg-white z-50 shadow-2xl"
            >
              {/* محتوى القائمة للجوال مشابه لسطح المكتب ولكن مبسط */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <LilyIcon className="w-10 h-10 text-[#f78b9b]" />
                  <span className="text-xl font-light tracking-wide text-gray-800">LILIES</span>
                </div>
              </div>

              <nav className="p-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white'
                          : 'text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={18} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          active ? 'bg-white/20' : 'bg-gray-100'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
                >
                  <FaSignOutAlt size={18} />
                  <span className="text-sm font-medium">تسجيل الخروج</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminSidebar;