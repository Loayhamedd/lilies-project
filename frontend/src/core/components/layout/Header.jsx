import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaCog, FaSignOutAlt, FaChevronDown } from 'react-icons/fa';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCategories } from '../../context/CategoryContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('products'); // 'products' or 'boxes'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  
  const searchInputRef = useRef(null);
  const typeMenuRef = useRef(null);
  const categoryMenuRef = useRef(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const { isAdminLoggedIn, adminLogout } = useAdminAuth();
  const { categories } = useCategories();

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
      if (typeMenuRef.current && !typeMenuRef.current.contains(event.target)) {
        setShowTypeMenu(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
        setShowCategoryMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // دالة البحث - عند الضغط على Enter
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      performSearch();
    }
  };

  // دالة البحث - عند النقر على اقتراح
  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setTimeout(() => performSearch(), 100);
  };

  // تنفيذ البحث والتنقل إلى الصفحة المناسبة
  const performSearch = () => {
    if (searchQuery.trim()) {
      if (searchType === 'products') {
        // البحث في المنتجات
        let url = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
        if (selectedCategory !== 'all') {
          url += `&category=${selectedCategory}`;
        }
        navigate(url);
      } else {
        // البحث في البوكسات
        let url = `/boxes?search=${encodeURIComponent(searchQuery.trim())}`;
        if (selectedCategory !== 'all') {
          url += `&category=${selectedCategory}`;
        }
        navigate(url);
      }
      setIsSearchOpen(false);
      setSearchQuery('');
      setShowTypeMenu(false);
      setShowCategoryMenu(false);
    }
  };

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

  // فئات المنتجات المتاحة للبحث
  const productCategories = [
    { id: 'all', name: 'جميع المنتجات', icon: '✨' },
    { id: 'makeup', name: 'ميك اب', icon: '💄' },
    { id: 'skincare', name: 'العناية بالبشرة', icon: '🧴' },
    { id: 'tools', name: 'أدوات', icon: '🪞' },
    { id: 'equipment', name: 'معدات', icon: '⚡' },
    ...(categories || []).map(cat => ({
      id: cat.id.toString(),
      name: cat.arabicName || cat.name,
      icon: '📁'
    }))
  ];

  // فئات البوكسات المتاحة للبحث
  const boxCategories = [
    { id: 'all', name: 'جميع البوكسات', icon: '🎁' },
    { id: 'ready', name: 'بوكسات جاهزة', icon: '📦' },
    { id: 'routines', name: 'روتين عناية', icon: '🧴' },
    { id: 'custom', name: 'بوكسات مخصصة', icon: '🎨' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="w-full px-7 lg:px-12 py-9">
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
          <Link to="/" className="flex items-center gap-2 lg:absolute lg:right-0 group mr-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
            </div>
            <span className="text-3xl font-light tracking-wide text-gray-800">LILIES</span>
            <div className="relative w-11 h-11 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-all">
              <span className="text-white font-bold text-lg">L</span>
            </div>
          </Link>

          {/* قائمة التنقل */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[18px] font-medium transition-all relative group ${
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
          <div className="flex items-center gap-3 lg:absolute lg:left-0 ml-8 ">
            
            {/* بحث - متطور مع قوائم منسدلة */}
            <div className="relative" ref={searchInputRef}>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-[#f78b9b] rounded-full hover:bg-[#FFB6C1]/10 transition-all"
              >
                <FaSearch size={23} />
              </button>
              
              {isSearchOpen && (
                <div className="absolute left-0 top-full mt-2 w-96 bg-white rounded-xl shadow-xl border border-[#f78b9b]/20 overflow-hidden">
                  <div className="p-4">
                    {/* شريط البحث مع خيارات متقدمة */}
                    <div className="flex gap-2 mb-3">
                      {/* اختيار نوع البحث */}
                      <div className="relative flex-1" ref={typeMenuRef}>
                        <button
                          onClick={() => setShowTypeMenu(!showTypeMenu)}
                          className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
                        >
                          <span>{searchType === 'products' ? '🔍 منتجات' : '🎁 بوكسات'}</span>
                          <FaChevronDown size={12} className={`transition-transform ${showTypeMenu ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {showTypeMenu && (
                          <div className="absolute top-full right-0 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                            <button
                              onClick={() => {
                                setSearchType('products');
                                setSelectedCategory('all');
                                setShowTypeMenu(false);
                              }}
                              className="w-full text-right px-3 py-2 text-sm text-gray-700 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-colors"
                            >
                              🔍 منتجات
                            </button>
                            <button
                              onClick={() => {
                                setSearchType('boxes');
                                setSelectedCategory('all');
                                setShowTypeMenu(false);
                              }}
                              className="w-full text-right px-3 py-2 text-sm text-gray-700 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-colors"
                            >
                              🎁 بوكسات
                            </button>
                          </div>
                        )}
                      </div>

                      {/* اختيار الفئة */}
                      <div className="relative flex-1" ref={categoryMenuRef}>
                        <button
                          onClick={() => setShowCategoryMenu(!showCategoryMenu)}
                          className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors border border-gray-200"
                        >
                          <span>
                            {selectedCategory === 'all' 
                              ? (searchType === 'products' ? '✨ جميع المنتجات' : '🎁 جميع البوكسات')
                              : productCategories.find(c => c.id === selectedCategory)?.name || 'اختر فئة'}
                          </span>
                          <FaChevronDown size={12} className={`transition-transform ${showCategoryMenu ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {showCategoryMenu && (
                          <div className="absolute top-full right-0 mt-1 w-full max-h-60 overflow-y-auto bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                            {(searchType === 'products' ? productCategories : boxCategories).map((cat) => (
                              <button
                                key={cat.id}
                                onClick={() => {
                                  setSelectedCategory(cat.id);
                                  setShowCategoryMenu(false);
                                }}
                                className={`w-full text-right px-3 py-2 text-sm transition-colors hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] ${
                                  selectedCategory === cat.id ? 'bg-[#f78b9b]/10 text-[#f78b9b] font-medium' : 'text-gray-700'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <span>{cat.icon}</span>
                                  <span>{cat.name}</span>
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* حقل البحث */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={handleSearchKeyPress}
                        placeholder={searchType === 'products' ? 'ابحثي عن منتج...' : 'ابحثي عن بوكس...'}
                        className="flex-1 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#f78b9b] border border-gray-200"
                        autoFocus
                      />
                      <button
                        onClick={performSearch}
                        className="px-4 py-2 bg-[#f78b9b] text-white rounded-lg text-sm hover:bg-[#ff9eb0] transition-colors"
                      >
                        بحث
                      </button>
                    </div>

                    {/* اقتراحات البحث */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-400 mb-2">اقتراحات:</p>
                      <div className="flex flex-wrap gap-2">
                        {searchType === 'products' ? (
                          <>
                            <button 
                              onClick={() => handleSuggestionClick('أقنعة')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              أقنعة
                            </button>
                            <button 
                              onClick={() => handleSuggestionClick('فرش')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              فرش
                            </button>
                            <button 
                              onClick={() => handleSuggestionClick('كريم')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              كريم
                            </button>
                          </>
                        ) : (
                          <>
                            <button 
                              onClick={() => handleSuggestionClick('كرز')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              بوكس الكرز
                            </button>
                            <button 
                              onClick={() => handleSuggestionClick('فراولة')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              بوكس الفراولة
                            </button>
                            <button 
                              onClick={() => handleSuggestionClick('دبدوب')}
                              className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                            >
                              بوكس الدبدوب
                            </button>
                          </>
                        )}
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

                <button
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
                className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-[#f78b9b] text-white rounded-full text-sm font-medium hover:bg-[#ff9eb0] transition-all hover:scale-105 shadow-md"
              >
                <FaUser size={20} />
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