import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSearch, FaShoppingCart } from 'react-icons/fa';
import { useProducts } from '../../../core/context/ProductContext';
import { useCategories } from '../../../core/context/CategoryContext';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';
import { toast } from 'react-toastify';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import ImgSlider1 from "../../../assets/slider/slider1.jpg";
import ImgSlider2 from "../../../assets/slider/slider2.png";
import ImgSlider3 from "../../../assets/slider/slider3.png";

// صور السلايدر
const sliderImages = [
  {
    id: 1,
    image: ImgSlider1,
    title: 'مجموعة العناية بالبشرة',
    subtitle: 'اكتشفي روتينك المثالي'
  },
  {
    id: 2,
    image: ImgSlider2,
    title: 'أدوات مكياج احترافية',
    subtitle: 'لإطلالة مثالية'
  },
  {
    id: 3,
    image: ImgSlider3,
    title: 'مرطبات وكريمات وسيرومات التجميل',
    subtitle: 'لنضارة وإشراقة دائمة'
  }
];

const ProductsPage = () => {
  const location = useLocation();
  const { products, loading: productsLoading, error: productsError } = useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [addingToCart, setAddingToCart] = useState({}); // تتبع حالة الإضافة لكل منتج
  const productsPerPage = 9;

  // التمرير إلى أعلى الصفحة
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // قراءة معامل الفئة من الرابط
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [location]);

  // تحديث المنتجات عند تغيير الفئة أو البحث
  useEffect(() => {
    if (!products || products.length === 0) {
      setFilteredProducts([]);
      return;
    }

    let result = [...products];
    
    // تطبيق فلتر الفئة
    if (selectedCategory !== 'all') {
      result = result.filter(p => 
        p.categoryId?.toString() === selectedCategory ||
        p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    
    // تطبيق البحث
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name?.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
      );
    }
    
    setFilteredProducts(result);
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, products]);

  // تحديث المنتجات المعروضة حسب الصفحة
  useEffect(() => {
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    setDisplayedProducts(filteredProducts.slice(start, end));
  }, [filteredProducts, currentPage]);

  // دالة إضافة المنتج إلى السلة
  const handleAddToCart = (product, e) => {
    e.preventDefault(); // منع التنقل إلى صفحة التفاصيل
    e.stopPropagation(); // منع انتشار الحدث
    
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً لإضافة المنتجات إلى السلة');
      return;
    }

    if (!product.inStock) {
      toast.error('المنتج غير متوفر');
      return;
    }

    // تفعيل حالة التحميل لهذا المنتج
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));

    // إضافة إلى السلة (بكمية 1)
    addToCart(product, 1);

    // إظهار رسالة نجاح
    toast.success(`تمت إضافة ${product.name} إلى السلة`);

    // إعادة حالة التحميل بعد ثانية
    setTimeout(() => {
      setAddingToCart(prev => ({ ...prev, [product.id]: false }));
    }, 1000);
  };

  // قائمة الفئات
  const categorySections = [
    { id: 'all', name: 'الكل', icon: '✨', count: products?.length || 0 },
    ...(categories || []).map(cat => ({
      id: cat.id.toString(),
      name: cat.arabicName || cat.name,
      icon: '📁',
      count: products?.filter(p => p.categoryId === cat.id).length || 0
    }))
  ];

  // تحميل المزيد
  const loadMore = () => {
    if (currentPage * productsPerPage < filteredProducts.length) {
      setCurrentPage(prev => prev + 1);
    }
  };

  // عرض حالة التحميل
  if (productsLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">جاري تحميل المنتجات...</p>
        </div>
      </div>
    );
  }

  // عرض حالة الخطأ
  if (productsError) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😢</div>
          <h2 className="text-2xl font-medium text-gray-800 mb-2">حدث خطأ</h2>
          <p className="text-gray-500 mb-4">{productsError}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-[#f78b9b] text-white rounded-lg hover:bg-[#ff9eb0] transition-colors"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-16">
      
      {/* سلايدر */}
      <div className="relative mb-8 mx-6 lg:mx-12">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="h-[200px] lg:h-[300px] w-full rounded-2xl overflow-hidden shadow-lg"
        >
          {sliderImages.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full w-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
                  <div className="text-right text-white pr-12">
                    <h2 className="text-2xl lg:text-3xl font-light mb-2">{slide.title}</h2>
                    <p className="text-base lg:text-lg opacity-90">{slide.subtitle}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        
        {/* شريط بحث */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحثي عن منتج..."
              className="w-full px-6 py-3 pr-14 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:border-[#f78b9b] focus:bg-white transition-all duration-300"
            />
            <FaSearch className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#f78b9b] transition-colors" size={18} />
          </div>
        </div>

        {/* تخطيط من عمودين */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* الأقسام */}
          <div className="lg:w-64">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-20">
              <h3 className="text-base font-medium text-gray-800 mb-3 pb-2 border-b border-gray-100">
                الأقسام
              </h3>
              <div className="space-y-1">
                {categorySections.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-[#f78b9b] text-white'
                        : 'hover:bg-[#f78b9b]/5 text-gray-600 hover:text-[#f78b9b]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-sm">{cat.icon}</span>
                      <span className="text-xs font-medium">{cat.name}</span>
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      selectedCategory === cat.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
              
              <div className="mt-4 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center">
                  {filteredProducts.length} منتج
                </p>
              </div>
            </div>
          </div>

          {/* شبكة المنتجات */}
          <div className="flex-1">
            {displayedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProducts.map((product) => (
                    <div 
                      key={product.id}
                      className="group relative bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300"
                    >
                      {/* رابط لصفحة التفاصيل (باقي الكارد) */}
                      <Link to={`/product/${product.id}`}>
                        <div className="relative h-56 overflow-hidden bg-gray-50">
                          <img
                            src={product.image || 'https://via.placeholder.com/300'}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/300';
                            }}
                          />
                          
                          {product.oldPrice && (
                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              خصم {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                            </div>
                          )}
                        </div>
                        
                        <div className="p-3">
                          <span className="text-[10px] text-[#f78b9b] uppercase tracking-wider">
                            {product.brand}
                          </span>
                          <h3 className="text-sm font-medium text-gray-800 mt-1 mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          
                          <div className="flex items-center gap-1 mb-2">
                            <div className="flex items-center gap-0.5 text-sm">
                              {[1,2,3,4,5].map(star => (
                                <span key={star} className={star <= Math.round(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}>
                                  ★
                                </span>
                              ))}
                            </div>
                            <span className="text-xs text-gray-400">({product.reviews || 0})</span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-base font-bold text-gray-900">
                                ${product.price}
                              </span>
                              {product.oldPrice && (
                                <span className="text-xs text-gray-400 line-through">
                                  ${product.oldPrice}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>

                      {/* زر الإضافة للسلة - منفصل */}
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={addingToCart[product.id] || !product.inStock || !isLoggedIn}
                        className={`absolute bottom-3 left-3 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md hover:shadow-lg ${
                          !isLoggedIn
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : !product.inStock
                              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              : addingToCart[product.id]
                                ? 'bg-green-500 text-white scale-110'
                                : 'bg-[#f78b9b] text-white hover:bg-[#ff9eb0] hover:scale-110'
                        }`}
                        title={!isLoggedIn ? 'يجب تسجيل الدخول' : !product.inStock ? 'غير متوفر' : 'أضف للسلة'}
                      >
                        {addingToCart[product.id] ? (
                          <span className="text-lg">✓</span>
                        ) : (
                          <FaShoppingCart size={16} />
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                {/* زر تحميل المزيد */}
                {currentPage * productsPerPage < filteredProducts.length && (
                  <div className="text-center mt-10">
                    <button 
                      onClick={loadMore}
                      className="px-6 py-2 bg-[#f78b9b] text-white rounded-lg text-sm font-medium hover:bg-[#ff9eb0] transition-all hover:shadow-md"
                    >
                      تحميل المزيد
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-base font-medium text-gray-800 mb-1">لا توجد منتجات</h3>
                <p className="text-xs text-gray-500">لم نتمكن من العثور على منتجات تطابق بحثك</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;