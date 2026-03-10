import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram, FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useProducts } from '../../../core/context/ProductContext';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext'; // ✅ إضافة استيراد useAuth
import LilyIcon from '../../../core/components/ui/LilyIcon';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth(); // ✅ استخدام useAuth
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHeartHovered, setIsHeartHovered] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const foundProduct = getProductById(parseInt(productId));
    
    if (foundProduct) {
      setProduct(foundProduct);
      setLoading(false);
    } else {
      setTimeout(() => {
        toast.error('المنتج غير موجود');
        navigate('/products');
      }, 1000);
    }
    
    window.scrollTo(0, 0);
  }, [productId, getProductById, navigate]);

  useEffect(() => {
    if (product) {
      const savedWishlist = localStorage.getItem('productWishlist');
      if (savedWishlist) {
        const wishlist = JSON.parse(savedWishlist);
        setIsWishlisted(wishlist.includes(product.id));
      }
    }
  }, [product]);

  useEffect(() => {
    if (product) {
      const savedWishlist = localStorage.getItem('productWishlist');
      let wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
      
      if (isWishlisted && !wishlist.includes(product.id)) {
        wishlist.push(product.id);
      } else if (!isWishlisted && wishlist.includes(product.id)) {
        wishlist = wishlist.filter(id => id !== product.id);
      }
      
      localStorage.setItem('productWishlist', JSON.stringify(wishlist));
    }
  }, [isWishlisted, product]);

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleAddToCart = () => {
    // ✅ التحقق من تسجيل الدخول
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً لإضافة المنتجات إلى السلة');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    addToCart(product, quantity);
    setAddedToCart(true);
    toast.success('تمت إضافة المنتج إلى السلة');
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discountPercentage = product?.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-20 pb-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-gray-500">جاري تحميل المنتج...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-20 pb-12 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-3">😢</div>
          <h2 className="text-xl font-medium text-gray-800 mb-2">المنتج غير موجود</h2>
          <p className="text-sm text-gray-500 mb-5">عذراً، لم نتمكن من العثور على المنتج المطلوب</p>
          <Link 
            to="/products" 
            className="inline-block px-5 py-2 bg-[#f78b9b] text-white rounded-lg text-sm hover:bg-[#ff9eb0] transition-colors"
          >
            العودة إلى المنتجات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-16 pb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl relative">
        
        {/* رابط العودة */}
        <div className="relative z-20 mb-6">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all group border border-gray-100"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:-translate-x-1 transition-transform">
              <path d="M15 8L1 8M1 8L8 15M1 8L8 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium text-gray-600">العودة إلى المنتجات</span>
          </Link>
        </div>

        {/* بطاقة المنتج */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* قسم الصورة */}
            <div className="lg:w-5/12">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#f78b9b]/20 to-[#FFDAB9]/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative rounded-xl overflow-hidden shadow-lg bg-gray-50">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {product.oldPrice && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-md">
                      خصم {discountPercentage}%
                    </div>
                  )}
                  
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    onMouseEnter={() => setIsHeartHovered(true)}
                    onMouseLeave={() => setIsHeartHovered(false)}
                    className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                      isWishlisted 
                        ? 'bg-red-500 text-white scale-110' 
                        : isHeartHovered
                          ? 'bg-red-500 text-white scale-110'
                          : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-red-500 hover:text-white hover:scale-110'
                    }`}
                  >
                    {(isWishlisted || isHeartHovered) ? (
                      <FaHeart size={16} className="animate-pulse" />
                    ) : (
                      <FaRegHeart size={16} />
                    )}
                  </button>
                </div>
                
                <div className="absolute -bottom-2 -right-2 bg-[#f78b9b] text-white text-[10px] px-3 py-1.5 rounded-full shadow-md">
                  ✅ أصلية 100%
                </div>
              </div>
            </div>

            {/* تفاصيل المنتج */}
            <div className="lg:w-7/12">
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl lg:text-3xl font-semibold text-gray-800">{product.name}</h1>
              </div>

              <div className="flex items-center flex-wrap gap-2 mb-3">
                <span className="bg-[#f78b9b]/10 text-[#f78b9b] text-xs px-2 py-0.5 rounded-full">{product.brand}</span>
                <span className="text-xs text-gray-300">•</span>
                <span className="text-xs text-gray-500">{product.category}</span>
              </div>

              <div className="flex items-center flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-sm ${i < Math.floor(product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                  ))}
                </div>
                <span className="text-xs text-gray-400">({product.reviews || 0})</span>
                <span className="text-xs text-gray-300">•</span>
                <span className="text-xs text-gray-400">SKU: {product.sku || 'LIL-000'}</span>
              </div>

              <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-5 mb-4">
                <div className="flex items-center gap-3">
                  <div>
                    {product.oldPrice && (
                      <span className="text-gray-400 text-sm line-through block">${product.oldPrice}</span>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-[#f78b9b]">${product.price}</span>
                      {discountPercentage > 0 && (
                        <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                          -{discountPercentage}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full mb-4 ${
                product.inStock ? 'bg-green-50' : 'bg-red-50'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></span>
                <span className="text-xs font-medium text-gray-700">{product.inStock ? 'متوفر' : 'غير متوفر'}</span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {product.description || 'وصف المنتج غير متوفر'}
              </p>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                  <button
                    onClick={decreaseQuantity}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.33398 7H11.6673" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <span className="w-8 text-center text-gray-800 font-semibold text-sm">{quantity}</span>
                  <button
                    onClick={increaseQuantity}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.33398 6.99998H11.6673M7.00065 2.33331V11.6666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 h-9 rounded-full text-sm font-medium transition-all ${
                    !isLoggedIn
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : product.inStock
                        ? addedToCart
                          ? 'bg-green-500 text-white'
                          : 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-md'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                  title={!isLoggedIn ? 'يجب تسجيل الدخول أولاً' : ''}
                >
                  {!isLoggedIn ? 'سجل دخول أولاً' : (addedToCart ? '✓ تمت الإضافة' : 'أضف للسلة')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 p-2 rounded-lg">
                  <svg className="text-green-500" width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 18.5C5.8575 18.5 2.5 15.1425 2.5 11C2.5 6.8575 5.8575 3.5 10 3.5C14.1425 3.5 17.5 6.8575 17.5 11C17.5 15.1425 14.1425 18.5 10 18.5ZM9.25 8.75V11.75H12.25V13.25H7.75V8.75H9.25Z"/>
                  </svg>
                  <span>شحن سريع</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 p-2 rounded-lg">
                  <svg className="text-green-500" width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2.5L12.5 7.5L17.5 8.5L14.5 12L15 17.5L10 15L5 17.5L5.5 12L2.5 8.5L7.5 7.5L10 2.5Z"/>
                  </svg>
                  <span>منتجات أصلية</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500">مشاركة:</span>
                <div className="flex items-center gap-1.5">
                  <a href="#" className="w-7 h-7 bg-[#f78b9b]/10 rounded-full flex items-center justify-center text-[#f78b9b] hover:bg-[#f78b9b] hover:text-white transition-all">
                    <FaFacebookF size={12} />
                  </a>
                  <a href="#" className="w-7 h-7 bg-[#f78b9b]/10 rounded-full flex items-center justify-center text-[#f78b9b] hover:bg-[#f78b9b] hover:text-white transition-all">
                    <FaTwitter size={12} />
                  </a>
                  <a href="#" className="w-7 h-7 bg-[#f78b9b]/10 rounded-full flex items-center justify-center text-[#f78b9b] hover:bg-[#f78b9b] hover:text-white transition-all">
                    <FaPinterestP size={12} />
                  </a>
                  <a href="#" className="w-7 h-7 bg-[#f78b9b]/10 rounded-full flex items-center justify-center text-[#f78b9b] hover:bg-[#f78b9b] hover:text-white transition-all">
                    <FaInstagram size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;