import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
  FaArrowRight, FaHeart, FaRegHeart, FaShare, 
  FaFacebookF, FaTwitter, FaPinterestP, FaInstagram,
  FaMinus, FaPlus, FaShoppingCart, FaStar, FaRegStar,
  FaStarHalfAlt, FaCheck, FaGift, FaTruck, FaShieldAlt,
  FaUndo, FaClock, FaLeaf, FaGem, FaAward, FaRibbon,
  FaShareAlt, FaBookmark, FaRegBookmark
} from 'react-icons/fa';
import { MdVerified, MdLocalShipping, MdSecurity, MdRefresh } from 'react-icons/md';
import { GiSparkles, GiDiamondRing, GiRibbonMedal } from 'react-icons/gi';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';
import { useBoxes } from '../../../core/context/BoxContext';

// بيانات التقييمات (ثابتة)
const reviewsData = [
  {
    id: 1,
    name: 'سارة أحمد',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    date: '٢٠ فبراير ٢٠٢٥',
    title: 'أفضل بوكس جربته',
    comment: 'البوكس رائع جداً، المنتجات ذات جودة عالية والتغليف فاخر. أنصح الجميع بتجربته',
    likes: 24,
    verified: true
  },
  {
    id: 2,
    name: 'نورة محمد',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 4,
    date: '١٥ فبراير ٢٠٢٥',
    title: 'جميل جداً',
    comment: 'منتجات رائعة ورائحة الكرز تدوم طويلاً. سعر مناسب جداً مقارنة بالجودة',
    likes: 12,
    verified: true
  },
  {
    id: 3,
    name: 'لمى خالد',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
    date: '١٠ فبراير ٢٠٢٥',
    title: 'هدية مثالية',
    comment: 'اشتريته كهدية لصديقتي وكانت سعيدة جداً. التغليف أنيق والمنتجات فاخرة',
    likes: 18,
    verified: true
  }
];

// منتجات مشابهة (ثابتة)
const similarBoxes = [
  {
    id: 'strawberry',
    title: 'بوكس الفراولة',
    price: 169,
    image: '/src/assets/products/strawberry.jpg',
    icon: '🍓'
  },
  {
    id: 'teddy',
    title: 'بوكس الدبدوب',
    price: 199,
    image: "/src/assets/products/teddy.png",
    icon: '🧸'
  },
  {
    id: 'morning',
    title: 'روتين صباحي',
    price: 249,
    image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80',
    icon: '☀️'
  }
];

const BoxDetailPage = () => {
  const { boxId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const { getBoxById } = useBoxes();
  
  const [box, setBox] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  useEffect(() => {
    const id = isNaN(boxId) ? boxId : parseInt(boxId);
    const foundBox = getBoxById(id);
    
    if (foundBox) {
      setBox(foundBox);
      setSelectedImage(foundBox.image || foundBox.mainImage || foundBox.image);
    }
    
    setLoading(false);
    window.scrollTo(0, 0);
  }, [boxId, getBoxById]);

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleAddToCart = () => {
    // ✅ التحقق من تسجيل الدخول
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً لإضافة البوكسات إلى السلة');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    addToCart({
      id: box.id,
      name: box.title,
      price: box.price,
      image: box.image || box.mainImage,
      brand: box.brand || 'LILIES',
      quantity: quantity
    });
    setAddedToCart(true);
    toast.success('تمت إضافة البوكس إلى السلة', {
      position: "bottom-center",
      autoClose: 2000,
      icon: '🎁'
    });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    // ✅ التحقق من تسجيل الدخول
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    handleAddToCart();
    setTimeout(() => navigate('/checkout'), 1000);
  };

  const discountPercentage = box?.originalPrice 
    ? Math.round(((box.originalPrice - box.price) / box.originalPrice) * 100) 
    : 0;

  const totalSavings = box?.originalPrice ? box.originalPrice - box.price : 0;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalf = (rating || 0) % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-400 text-sm" />);
    }

    if (hasHalf) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 text-sm" />);
    }

    const remaining = 5 - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400 text-sm" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-[#f78b9b] border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-500">جاري تحميل تجربتك الفاخرة...</p>
        </div>
      </div>
    );
  }

  if (!box) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-8xl mb-4"
          >
            📦❌
          </motion.div>
          <h2 className="text-3xl font-light text-gray-800 mb-2">البوكس غير موجود</h2>
          <p className="text-gray-500 mb-8">عذراً، لم نتمكن من العثور على البوكس المطلوب</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/boxes" 
              className="inline-block px-8 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg transition-all"
            >
              العودة إلى مكتبة الجمال
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ToastContainer rtl={true} theme="colored" />
      
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* شريط التنقل العلوي المحسن */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <Link 
              to="/boxes" 
              className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-all"
            >
              <FaArrowRight size={14} className="group-hover:-translate-x-1 transition-transform text-[#f78b9b]" />
              <span className="text-sm font-medium text-gray-600">العودة إلى المكتبة</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSaved(!isSaved)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isSaved ? 'bg-[#f78b9b] text-white' : 'bg-white text-gray-400 hover:text-[#f78b9b]'
                } shadow-sm hover:shadow-md`}
                title={isSaved ? "إزالة من المحفوظات" : "حفظ"}
              >
                {isSaved ? <FaBookmark size={16} /> : <FaRegBookmark size={16} />}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="w-10 h-10 bg-white rounded-full shadow-sm hover:shadow-md flex items-center justify-center text-gray-400 hover:text-[#f78b9b] transition-colors relative"
                title="مشاركة"
              >
                <FaShareAlt size={16} />
                
                <AnimatePresence>
                  {showShareMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-xl p-2 flex gap-2 z-50"
                    >
                      <button className="w-8 h-8 bg-[#1877F2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                        <FaFacebookF size={14} />
                      </button>
                      <button className="w-8 h-8 bg-[#1DA1F2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                        <FaTwitter size={14} />
                      </button>
                      <button className="w-8 h-8 bg-[#E4405F] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                        <FaInstagram size={14} />
                      </button>
                      <button className="w-8 h-8 bg-[#BD081C] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                        <FaPinterestP size={14} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* بطاقة المنتج الفاخرة - كاملة مع كل الأقسام */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
          >
            {/* شريط الشارات الفاخر - كامل */}
            <div className="flex flex-wrap gap-2 p-4 bg-gradient-to-r from-[#f78b9b]/5 to-[#FFDAB9]/5 border-b border-gray-100">
              {box.featured && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full shadow-lg"
                >
                  <GiSparkles className="text-yellow-300" />
                  مميز
                </motion.span>
              )}
              {box.limited && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs rounded-full shadow-lg"
                >
                  <GiDiamondRing />
                  إصدار محدود
                </motion.span>
              )}
              {box.new && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs rounded-full shadow-lg"
                >
                  <GiRibbonMedal />
                  وافد جديد
                </motion.span>
              )}
              {box.handmade && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs rounded-full shadow-lg"
                >
                  <FaLeaf />
                  صناعة يدوية
                </motion.span>
              )}
              {box.eco && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs rounded-full shadow-lg"
                >
                  <FaLeaf />
                  صديقة للبيئة
                </motion.span>
              )}
            </div>

            <div className="flex flex-col lg:flex-row">
              
              {/* قسم الصور - كامل مع معرض الصور */}
              <div className="lg:w-[500px] p-6 bg-gradient-to-br from-gray-50 to-white">
                {/* الصورة الرئيسية */}
                <motion.div 
                  className="relative group mb-4"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={selectedImage || box.image} 
                      alt={box.title} 
                      className="w-full h-auto object-cover"
                    />
                    
                    {/* أيقونة البوكس العائمة */}
                    <motion.div 
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center text-4xl border-4 border-white"
                    >
                      {box.icon || '🎁'}
                    </motion.div>
                  </div>
                </motion.div>

                {/* معرض الصور المصغر - إذا وجدت صور متعددة */}
                {box.gallery && box.gallery.length > 0 && (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {box.gallery.map((img, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedImage(img)}
                        className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          selectedImage === img ? 'border-[#f78b9b] shadow-lg' : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>

              {/* تفاصيل المنتج - القسم الأيمن */}
              <div className="flex-1 p-8">
                {/* العنوان والعلامات */}
                <div className="mb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2">{box.title}</h1>
                      <p className="text-[#f78b9b] text-xl">{box.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsWishlisted(!isWishlisted)}
                        className={`p-3 rounded-full transition-all ${
                          isWishlisted ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400 hover:text-red-500'
                        }`}
                      >
                        {isWishlisted ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
                      </motion.button>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        box.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {box.inStock ? 'متوفر' : 'غير متوفر'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* التقييم والثقة */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {renderStars(box.rating)}
                  </div>
                  <span className="text-sm text-gray-500">({box.reviews || 0} تقييم)</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="flex items-center gap-1 text-sm text-green-600">
                    <MdVerified />
                    موثق
                  </span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="flex items-center gap-1 text-sm text-[#f78b9b]">
                    <FaAward />
                    أفضل جودة
                  </span>
                </div>

                {/* السعر والخصم */}
                <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      {box.originalPrice && (
                        <span className="text-gray-400 text-lg line-through block">${box.originalPrice}</span>
                      )}
                      <div className="flex items-center gap-3">
                        <span className="text-5xl font-bold text-[#f78b9b]">${box.price}</span>
                        {discountPercentage > 0 && (
                          <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-medium">
                            وفر {discountPercentage}%
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* حاسبة التوفير */}
                    {totalSavings > 0 && (
                      <div className="text-right">
                        <span className="text-sm text-gray-400">توفيرك</span>
                        <p className="text-2xl font-bold text-green-600">${totalSavings}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* الماركة والفئة */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">الماركة:</span>
                    <span className="text-sm font-medium text-gray-800 bg-gray-100 px-3 py-1 rounded-full">
                      {box.brand || 'LILIES'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">الفئة:</span>
                    <span className="text-sm font-medium text-gray-800 bg-gray-100 px-3 py-1 rounded-full">
                      {box.category === 'ready' ? 'بوكس جاهز' : 
                       box.category === 'routines' ? 'روتين عناية' : 
                       box.category === 'custom' ? 'بوكس مخصص' : box.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">SKU:</span>
                    <span className="text-sm font-medium text-gray-800">{box.sku || 'BOX-000'}</span>
                  </div>
                </div>

                {/* القصة الفاخرة */}
                <div className="mb-6 relative">
                  <div className="absolute -right-2 top-0 w-1 h-full bg-gradient-to-b from-[#f78b9b] to-[#FFDAB9] rounded-full"></div>
                  <div className="pr-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <GiSparkles className="text-[#f78b9b]" />
                      القصة
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed italic">
                      "{box.storyFull || box.story || 'قصة جميلة تنتظرك...'}"
                    </p>
                  </div>
                </div>

                {/* فوائد المنتج */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">الفوائد:</h3>
                  <div className="flex flex-wrap gap-2">
                    {(box.benefits || ['ترطيب عميق', 'مضاد للأكسدة', 'مناسب لجميع أنواع البشرة']).map((benefit, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-1 text-xs bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 text-[#f78b9b] px-3 py-1.5 rounded-full"
                      >
                        <FaCheck size={10} />
                        {benefit}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* الكمية والإجراءات - مع تعديل حالة تسجيل الدخول */}
                <div className="space-y-3 mb-6">
                  {/* محدد الكمية */}
                  <div className="flex items-center justify-end">
                    <div className="flex items-center border-2 border-gray-200 rounded-full overflow-hidden w-32">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={decreaseQuantity}
                        className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                      >
                        <FaMinus size={12} />
                      </motion.button>
                      <span className="flex-1 text-center text-gray-800 font-semibold">{quantity}</span>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={increaseQuantity}
                        className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                      >
                        <FaPlus size={12} />
                      </motion.button>
                    </div>
                  </div>

                  {/* أزرار الإجراءات - مع شرط تسجيل الدخول */}
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAddToCart}
                      disabled={!box.inStock}
                      className={`flex-1 h-12 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                        !isLoggedIn
                          ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                          : box.inStock
                            ? addedToCart
                              ? 'bg-green-500 text-white'
                              : 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-lg'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                      title={!isLoggedIn ? 'يجب تسجيل الدخول أولاً' : ''}
                    >
                      {!isLoggedIn ? (
                        'سجل دخول أولاً'
                      ) : addedToCart ? (
                        <>✓ تمت الإضافة</>
                      ) : (
                        <>
                          <FaShoppingCart size={16} />
                          <span>أضف للسلة</span>
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBuyNow}
                      disabled={!box.inStock}
                      className={`flex-1 h-12 rounded-xl font-medium transition-all ${
                        !isLoggedIn
                          ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                          : box.inStock
                            ? 'bg-gray-900 text-white hover:bg-gray-800'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                      title={!isLoggedIn ? 'يجب تسجيل الدخول أولاً' : ''}
                    >
                      {!isLoggedIn ? 'سجل دخول أولاً' : 'شراء الآن'}
                    </motion.button>
                  </div>
                </div>

                {/* مزايا الشحن والضمان - 4 أقسام كاملة */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <FaTruck className="text-[#f78b9b]" size={18} />
                    <div>
                      <p className="text-xs font-medium text-gray-800">شحن سريع</p>
                      <p className="text-[10px] text-gray-400">2-3 أيام عمل</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <FaShieldAlt className="text-[#f78b9b]" size={18} />
                    <div>
                      <p className="text-xs font-medium text-gray-800">ضمان الجودة</p>
                      <p className="text-[10px] text-gray-400">منتجات أصلية</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <FaUndo className="text-[#f78b9b]" size={18} />
                    <div>
                      <p className="text-xs font-medium text-gray-800">إرجاع مجاني</p>
                      <p className="text-[10px] text-gray-400">خلال 14 يوم</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <FaClock className="text-[#f78b9b]" size={18} />
                    <div>
                      <p className="text-xs font-medium text-gray-800">دعم 24/7</p>
                      <p className="text-[10px] text-gray-400">خدمة عملاء</p>
                    </div>
                  </div>
                </div>

                {/* الوسوم */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-500">الوسوم:</span>
                  {(box.tags || ['عناية', 'بشرة', 'هدية']).map((tag, idx) => (
                    <Link
                      key={idx}
                      to={`/boxes?tag=${tag}`}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full hover:bg-[#f78b9b] hover:text-white transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* التبويبات - التفاصيل، المحتويات، المكونات، التقييمات */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden"
          >
            <div className="p-6">
              {/* عنوان التبويبات */}
              <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">
                تفاصيل <span className="font-bold text-[#f78b9b]">البوكس</span>
              </h2>

              {/* أزرار التبويبات */}
              <div className="flex flex-wrap gap-2 bg-gray-50 p-1 rounded-xl mb-6">
                {[
                  { id: 'details', label: 'التفاصيل', icon: '📖' },
                  { id: 'items', label: 'المحتويات', icon: '🎁' },
                  { id: 'ingredients', label: 'المكونات', icon: '🌿' },
                  { id: 'reviews', label: 'التقييمات', icon: '⭐' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-3 px-2 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
                      activeTab === tab.id
                        ? 'bg-white text-[#f78b9b] shadow-md'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* محتوى التبويبات */}
              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* تبويب التفاصيل */}
                    {activeTab === 'details' && (
                      <div className="prose max-w-none">
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6">
                          <p className="text-gray-600 leading-relaxed text-lg">{box.storyFull || box.story || 'قصة جميلة تنتظرك...'}</p>
                          <p className="text-gray-600 leading-relaxed mt-4">
                            تم تصميم هذا البوكس بعناية فائقة ليمنحك تجربة عناية استثنائية. 
                            كل منتج تم اختياره بدقة ليتناسب مع احتياجات بشرتك.
                          </p>
                          
                          {/* معلومات إضافية */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                              <div className="text-2xl mb-2">⏱️</div>
                              <p className="text-xs text-gray-500">الوقت المستغرق</p>
                              <p className="text-sm font-medium text-gray-800">{box.timeNeeded || '٢٠ دقيقة'}</p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                              <div className="text-2xl mb-2">🎉</div>
                              <p className="text-xs text-gray-500">المناسبات</p>
                              <p className="text-sm font-medium text-gray-800">{(box.occasions || ['هدية', 'عناية']).join(' • ')}</p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                              <div className="text-2xl mb-2">📦</div>
                              <p className="text-xs text-gray-500">عدد القطع</p>
                              <p className="text-sm font-medium text-gray-800">{(box.items || []).length || 3} قطع</p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                              <div className="text-2xl mb-2">💝</div>
                              <p className="text-xs text-gray-500">مناسب لـ</p>
                              <p className="text-sm font-medium text-gray-800">جميع المناسبات</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* تبويب المحتويات */}
                    {activeTab === 'items' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(box.items && box.items.length > 0 ? box.items : [
                          { name: 'منتج تجميل 1', quantity: 1, value: 49, description: 'وصف المنتج', image: box.image },
                          { name: 'منتج تجميل 2', quantity: 1, value: 59, description: 'وصف المنتج', image: box.image },
                          { name: 'منتج تجميل 3', quantity: 1, value: 69, description: 'وصف المنتج', image: box.image },
                        ]).map((item, idx) => (
                          <motion.div
                            key={idx}
                            whileHover={{ scale: 1.02 }}
                            className="flex gap-3 p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-md transition-all border border-gray-100"
                          >
                            <img 
                              src={item.image || box.image} 
                              alt={item.name}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
                              <p className="text-xs text-gray-400 mb-2">{item.description || 'وصف المنتج'}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 shadow-sm">
                                  الكمية: {item.quantity}
                                </span>
                                <span className="text-sm font-semibold text-[#f78b9b]">${item.value || item.price || 49}</span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* تبويب المكونات */}
                    {activeTab === 'ingredients' && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {(box.ingredients || ['مكون طبيعي 1', 'مكون طبيعي 2', 'مكون طبيعي 3', 'مكون طبيعي 4']).map((ingredient, idx) => (
                          <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all"
                          >
                            <div className="w-12 h-12 bg-[#f78b9b]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                              <FaLeaf className="text-[#f78b9b]" size={18} />
                            </div>
                            <p className="text-sm font-medium text-gray-800">{ingredient}</p>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* تبويب التقييمات */}
                    {activeTab === 'reviews' && (
                      <div className="space-y-4">
                        {reviewsData.map((review) => (
                          <motion.div
                            key={review.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100"
                          >
                            <div className="flex items-start gap-3">
                              <img 
                                src={review.avatar} 
                                alt={review.name}
                                className="w-10 h-10 rounded-full"
                              />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <div>
                                    <span className="text-sm font-medium text-gray-800">{review.name}</span>
                                    {review.verified && (
                                      <span className="mr-2 text-xs text-green-600 flex items-center gap-1">
                                        <MdVerified />
                                        مشترٍ موثق
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-xs text-gray-400">{review.date}</span>
                                </div>
                                <div className="flex items-center gap-1 mb-2">
                                  {renderStars(review.rating)}
                                </div>
                                <h4 className="text-sm font-medium text-gray-800 mb-1">{review.title}</h4>
                                <p className="text-xs text-gray-600 mb-2">{review.comment}</p>
                                <div className="flex items-center gap-2">
                                  <button className="text-xs text-gray-400 hover:text-[#f78b9b] transition-colors">
                                    مفيد ({review.likes})
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* منتجات مشابهة */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">
              قد <span className="font-bold text-[#f78b9b]">يعجبك</span> أيضاً
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {similarBoxes.map((item) => (
                <Link to={`/box/${item.id}`} key={item.id}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                  >
                    <div className="relative h-48">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">
                        {item.icon}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-medium text-gray-800 mb-2">{item.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-[#f78b9b]">${item.price}</span>
                        <button className="text-sm text-[#f78b9b] hover:underline">
                          عرض التفاصيل
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default BoxDetailPage;