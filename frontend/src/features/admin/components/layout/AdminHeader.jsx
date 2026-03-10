import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaSearch, FaBell, FaUser, FaCog, FaSignOutAlt,
  FaMoon, FaSun, FaChevronDown, FaHome  // ✅ إضافة FaHome
} from 'react-icons/fa';
import { useAdminAuth } from '../../../../core/context/AdminAuthContext';

const AdminHeader = ({ toggleSidebar, isDarkMode, setIsDarkMode }) => {
  const navigate = useNavigate();
  const { admin, adminLogout } = useAdminAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, text: 'طلب جديد من سارة أحمد', time: 'منذ 5 دقائق', read: false, type: 'order' },
    { id: 2, text: 'تقييم جديد على بوكس الكرز', time: 'منذ 15 دقيقة', read: false, type: 'review' },
    { id: 3, text: 'منتج "ماسك العين" أوشك على النفاد', time: 'منذ ساعة', read: true, type: 'stock' },
    { id: 4, text: 'مستخدم جديد: نورة محمد', time: 'منذ 3 ساعات', read: true, type: 'user' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    adminLogout();
    navigate('/login');
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 h-20 fixed top-0 left-0 right-0 z-40 pr-72 transition-all duration-300">
      <div className="h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          {/* زر القائمة للجوال */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden w-10 h-10 rounded-full bg-[#f78b9b]/10 flex items-center justify-center text-[#f78b9b]"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.5 5H17.5V6.66667H2.5V5ZM2.5 9.16667H17.5V10.8333H2.5V9.16667ZM2.5 13.3333H17.5V15H2.5V13.3333Z" />
            </svg>
          </button>

          {/* زر العودة للصفحة الرئيسية - ✅ جديد */}
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 bg-[#f78b9b]/10 text-[#f78b9b] rounded-xl hover:bg-[#f78b9b] hover:text-white transition-all"
            title="العودة للصفحة الرئيسية"
          >
            <FaHome size={18} />
            <span className="hidden md:inline text-sm font-medium">الرئيسية</span>
          </Link>

          {/* شريط البحث */}
          <div className="hidden md:block relative w-96">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث في المتجر..."
              className="w-full px-4 py-2 pr-10 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f78b9b] focus:bg-white transition-all"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* زر الوضع الليلي */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] transition-all"
          >
            {isDarkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>

          {/* الإشعارات */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] transition-all"
            >
              <FaBell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute left-0 top-full mt-2 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-800">الإشعارات</h3>
                  <button className="text-xs text-[#f78b9b] hover:underline">
                    تعليم الكل كمقروء
                  </button>
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${
                        !notif.read ? 'bg-[#f78b9b]/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 mt-2 rounded-full ${
                          notif.type === 'order' ? 'bg-blue-500' :
                          notif.type === 'review' ? 'bg-yellow-500' :
                          notif.type === 'stock' ? 'bg-red-500' : 'bg-green-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-700">{notif.text}</p>
                          <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                        </div>
                        {!notif.read && (
                          <span className="w-2 h-2 bg-[#f78b9b] rounded-full"></span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 text-center border-t border-gray-100">
                  <Link
                    to="/admin/notifications"
                    className="text-xs text-[#f78b9b] hover:underline"
                    onClick={() => setShowNotifications(false)}
                  >
                    عرض جميع الإشعارات
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* قائمة المستخدم */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 pr-3 border-r border-gray-200 hover:bg-gray-50 rounded-xl p-2 transition-all"
            >
<div className="w-10 h-10 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center text-white font-bold text-lg">
  {admin?.name?.charAt(0) || 'A'}
</div>
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-gray-800">{admin?.name || 'مدير الموقع'}</p>
                <p className="text-xs text-gray-400">مدير النظام</p>
              </div>
              <FaChevronDown size={12} className="text-gray-400" />
            </button>

            {showUserMenu && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div className="p-4 bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10">
                  <p className="text-sm font-medium text-gray-800">{admin?.name}</p>
                  <p className="text-xs text-gray-500">{admin?.email}</p>
                </div>

                <div className="p-2">
                  <Link
                    to="/admin/settings"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 transition-all"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <FaCog size={16} className="text-gray-400" />
                    <span className="text-sm">الإعدادات</span>
                  </Link>
                  
                  <hr className="my-2 border-gray-100" />
                  
                  <button
                    onClick={() => {
                      handleLogout();
                      setShowUserMenu(false);
                    }}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
                  >
                    <FaSignOutAlt size={16} />
                    <span className="text-sm">تسجيل الخروج</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;