import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { useProducts } from '../../../core/context/ProductContext';
import { getCategories } from '../data/categories'; // ✅ استيراد دالة الفئات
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
  const { products, getProductsByCategory, searchProducts } = useProducts();
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [categories, setCategories] = useState([]); // ✅ حالة للفئات

  // تحميل الفئات من localStorage
  useEffect(() => {
    setCategories(getCategories());
  }, []);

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
    let result = products;
    
    // تطبيق فلتر الفئة
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    // تطبيق البحث
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
    }
    
    setFilteredProducts(result);
  }, [selectedCategory, searchQuery, products]);

  // حساب أعداد المنتجات حسب الفئة
  const makeupCount = products.filter(p => p.category === 'makeup').length;
  const skincareCount = products.filter(p => p.category === 'skincare').length;
  const toolsCount = products.filter(p => p.category === 'tools').length;
  const equipmentCount = products.filter(p => p.category === 'equipment').length;
  const totalCount = products.length;

  // أقسام المنتجات - ✅ استخدام الفئات من localStorage مع الاحتفاظ بالثوابت
  const categorySections = [
    { id: 'all', name: 'الكل', icon: '✨', count: totalCount },
    { id: 'makeup', name: 'ميك اب', icon: '💄', count: makeupCount },
    { id: 'skincare', name: 'Skincare', icon: '🧴', count: skincareCount },
    { id: 'tools', name: 'أدوات', icon: '🪞', count: toolsCount },
    { id: 'equipment', name: 'معدات تجميل', icon: '⚡', count: equipmentCount },
    // ✅ إضافة الفئات المخصصة من localStorage
    ...categories.filter(cat => 
      !['makeup', 'skincare', 'tools', 'equipment'].includes(cat.name.toLowerCase())
    ).map(cat => ({
      id: cat.name.toLowerCase(),
      name: cat.arabicName || cat.name,
      icon: '📁',
      count: products.filter(p => p.category === cat.name.toLowerCase()).length
    }))
  ];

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
          
          {/* الأقسام - ✅ تستخدم الفئات المحدثة */}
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
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link 
                    to={`/product/${product.id}`} 
                    key={product.id}
                    className="block bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-56 overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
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
                          <span className="text-yellow-400">★★★★★</span>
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
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-base font-medium text-gray-800 mb-1">لا توجد منتجات</h3>
                <p className="text-xs text-gray-500">لم نتمكن من العثور على منتجات تطابق بحثك</p>
              </div>
            )}
          </div>
        </div>

        {/* زر تحميل المزيد */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-10">
            <button className="px-6 py-2 bg-[#f78b9b] text-white rounded-lg text-sm font-medium hover:bg-[#ff9eb0] transition-all hover:shadow-md">
              تحميل المزيد
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;