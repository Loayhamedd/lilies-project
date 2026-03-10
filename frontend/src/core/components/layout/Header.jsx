import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useAdminAuth } from '../../context/AdminAuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const { isAdminLoggedIn, adminLogout } = useAdminAuth();

  // تحديد نوع المستخدم
  const isAdmin = isAdminLoggedIn;
  const isUser = isLoggedIn && !isAdminLoggedIn;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (isAdmin) adminLogout();
    if (isUser) logout();
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'الرئيسية' },
    { path: '/products', label: 'المنتجات' },
    { path: '/boxes', label: 'البوكسات' },
    { path: '/about', label: 'من نحن' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="w-full px-6 lg:px-12 py-8">
        <div className="flex items-center justify-between relative max-w-7xl mx-auto">
          
          {/* القائمة للجوال */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-600 hover:text-[#f78b9b] rounded-full hover:bg-[#FFB6C1]/10 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* اللوجو */}
          <Link to="/" className="flex items-center gap-2 lg:absolute lg:right-0 group mr-12">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
            </div>
            <span className="text-xl font-light tracking-wide text-gray-800">LILIES</span>
            <div className="relative w-9 h-9 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-all">
              <span className="text-white font-bold text-lg">L</span>
            </div>
          </Link>

          {/* قائمة التنقل */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-all relative group ${
                  location.pathname === link.path
                    ? 'text-[#f78b9b]'
                    : 'text-gray-600 hover:text-[#f78b9b]'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 right-0 h-0.5 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>
          
          {/* أيقونات المستخدم */}
          <div className="flex items-center gap-3 lg:absolute lg:left-0 ml-8">
            
            {/* بحث - للجميع */}
            <div className="relative" ref={searchInputRef}>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-[#f78b9b] rounded-full hover:bg-[#FFB6C1]/10 transition-all"
              >
                <FaSearch size={16} />
              </button>
              
              {isSearchOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-[#f78b9b]/20 overflow-hidden">
                  <div className="p-3">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحثي عن منتج..."
                      className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#f78b9b]"
                      autoFocus
                    />
                    <div className="mt-2 pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-400 mb-2">مقترحات:</p>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600">أقنعة</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600">فرش</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600">بوكسات</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* حالة الأدمن */}
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="w-10 h-10 flex items-center justify-center text-purple-500 hover:text-purple-600 rounded-full hover:bg-purple-50 transition-all"
                  title="لوحة التحكم"
                >
                  <FaCog size={18} />
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-10 h-10 flex items-center justify-center text-red-500 hover:text-red-600 rounded-full hover:bg-red-50 transition-all"
                  title="تسجيل خروج"
                >
                  <FaSignOutAlt size={18} />
                </button>
              </>
            ) : isUser ? (
              // حالة العميل العادي
              <>
                <Link 
                  to="/account"
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-[#f78b9b] rounded-full hover:bg-[#FFB6C1]/10 transition-all"
                  title="حسابي"
                >
                  <FaUser size={16} />
                </Link>
                <Link 
                  to="/checkout" 
                  className="relative w-10 h-10 flex items-center justify-center bg-[#f78b9b] text-white rounded-full shadow-md hover:shadow-lg transition-all hover:bg-[#FFDAB9] hover:scale-105"
                >
                  <FaShoppingCart size={16} />
                  <span className="absolute -top-1 -right-1 bg-white text-[#f78b9b] text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-sm">
                    {cartCount}
                  </span>
                </Link>

=                <button
                  onClick={handleLogout}
                  className="w-10 h-10 flex items-center justify-center text-red-500 hover:text-red-600 rounded-full hover:bg-red-50 transition-all"
                  title="تسجيل خروج"
                >
                  <FaSignOutAlt size={18} />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#f78b9b] text-white rounded-full text-sm font-medium hover:bg-[#ff9eb0] transition-all hover:scale-105 shadow-md"
              >
                <FaUser size={14} />
                <span>تسجيل الدخول</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* القائمة المنسدلة للجوال */}
      <div className={`lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
        isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`} onClick={() => setIsMenuOpen(false)}>
        <div className={`absolute top-0 left-0 w-72 h-full bg-white shadow-2xl transform transition-transform duration-500 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`} onClick={(e) => e.stopPropagation()}>
          
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-lg font-light text-gray-800">LILIES</span>
            </div>
          </div>
          
          <nav className="p-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-4 py-3 text-gray-700 hover:text-[#f78b9b] hover:bg-[#f78b9b]/5 rounded-xl transition-all text-right text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-3 border-gray-100" />
            
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-purple-500 hover:bg-purple-50 rounded-xl transition-all text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>لوحة التحكم</span>
                  <FaCog size={16} />
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-between w-full px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all text-base"
                >
                  <span>تسجيل خروج</span>
                  <FaSignOutAlt size={16} />
                </button>
              </>
            ) : isUser ? (
              <>
                <Link
                  to="/account"
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-[#f78b9b] hover:bg-[#f78b9b]/5 rounded-xl transition-all text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>حسابي</span>
                  <FaUser size={16} />
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-between w-full px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all text-base"
                >
                  <span>تسجيل خروج</span>
                  <FaSignOutAlt size={16} />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-[#f78b9b] hover:bg-[#f78b9b]/5 rounded-xl transition-all text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>تسجيل الدخول</span>
                <FaUser size={16} />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;