import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaArrowRight, FaHeart, FaRegHeart, FaShareAlt, 
  FaMinus, FaPlus, FaShoppingCart, FaCheck, 
  FaGift, FaTruck, FaShieldAlt, FaUndoAlt, 
  FaClock, FaLeaf, FaGem, FaAward, FaRibbon,
  FaMagic, FaPalette, FaBox, FaTag, FaEdit, 
  FaTrash, FaSave, FaImage, FaUpload, FaSmile
} from 'react-icons/fa';
import { MdVerified, MdLocalShipping, MdSecurity, MdRefresh, MdColorLens } from 'react-icons/md';
import { GiSparkles, GiDiamondRing, GiRibbonMedal, GiPresent } from 'react-icons/gi';
import { BiCut } from 'react-icons/bi';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';

// قاعدة بيانات المنتجات المتاحة للتخصيص
const availableProducts = [
  {
    id: 'p1',
    name: 'ماسك العين بالكرز',
    category: 'العناية بالبشرة',
    price: 89,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🍒',
    description: 'ماسك غني بمستخلص الكرز لترطيب منطقة العين',
    benefits: ['ترطيب عميق', 'مضاد للأكسدة'],
    inStock: true,
    popular: true
  },
  {
    id: 'p2',
    name: 'كريم مرطب بالفراولة',
    category: 'العناية بالبشرة',
    price: 79,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🍓',
    description: 'كريم مرطب بخلاصة الفراولة لبشرة نضرة',
    benefits: ['ترطيب', 'تفتيح'],
    inStock: true,
    popular: true
  },
  {
    id: 'p3',
    name: 'سيروم فيتامين C',
    category: 'العناية بالبشرة',
    price: 129,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '✨',
    description: 'سيروم مركز بفيتامين C لتفتيح البشرة',
    benefits: ['تفتيح', 'إشراقة'],
    inStock: true,
    popular: true
  },
  {
    id: 'p4',
    name: 'طقم فرش مكياج',
    category: 'أدوات مكياج',
    price: 189,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🪞',
    description: 'طقم فرش احترافي من ألياف ناعمة',
    benefits: ['احترافي', 'ناعم'],
    inStock: true
  },
  {
    id: 'p5',
    name: 'أحمر شفاه سائل مات',
    category: 'مكياج',
    price: 89,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '💄',
    description: 'أحمر شفاه طويل المفعول',
    benefits: ['يدوم طويلاً', 'غير لزج'],
    inStock: true
  },
  {
    id: 'p6',
    name: 'لوحة ظلال عيون',
    category: 'مكياج',
    price: 159,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🎨',
    description: 'بالتة 12 لون غني ومتنوع',
    benefits: ['ألوان غنية', 'قابلة للدمج'],
    inStock: true
  },
  {
    id: 'p7',
    name: 'كريم ليلي مغذي',
    category: 'العناية بالبشرة',
    price: 119,
    image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🌙',
    description: 'كريم ليلي لتجديد البشرة',
    benefits: ['تغذية عميقة', 'تجديد الخلايا'],
    inStock: true
  },
  {
    id: 'p8',
    name: 'زيت تدليك بالكرز',
    category: 'العناية بالجسم',
    price: 71,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🍒',
    description: 'زيت طبيعي للتدليك والاسترخاء',
    benefits: ['استرخاء', 'ترطيب'],
    inStock: true
  },
  {
    id: 'p9',
    name: 'تونر منعش',
    category: 'العناية بالبشرة',
    price: 69,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '💧',
    description: 'تونر لتنقية وترطيب البشرة',
    benefits: ['تنقية', 'انتعاش'],
    inStock: true
  },
  {
    id: 'p10',
    name: 'لوشن جسم معطر',
    category: 'العناية بالجسم',
    price: 89,
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    icon: '🌸',
    description: 'لوشن خفيف برائحة منعشة',
    benefits: ['ترطيب', 'رائحة عطرة'],
    inStock: true
  }
];

// خيارات التغليف
const packagingOptions = [
  { id: 'standard', name: 'تغليف قياسي', price: 0, icon: '📦', description: 'تغليف أنيق وبسيط' },
  { id: 'premium', name: 'تغليف فاخر', price: 25, icon: '🎁', description: 'صندوق هدايا فاخر مع شريط ساتان' },
  { id: 'deluxe', name: 'تغليف ديلوكس', price: 45, icon: '💎', description: 'صندوق مخملي مع وردة طبيعية وبطاقة تهنئة' }
];

// خيارات المناسبات
const occasionOptions = [
  { id: 'birthday', name: 'عيد ميلاد', icon: '🎂' },
  { id: 'anniversary', name: 'ذكرى زواج', icon: '💑' },
  { id: 'graduation', name: 'تخرج', icon: '🎓' },
  { id: 'wedding', name: 'زفاف', icon: '💒' },
  { id: 'mother', name: 'عيد الأم', icon: '🌹' },
  { id: 'friendship', name: 'هدية صديقة', icon: '👯' },
  { id: 'selflove', name: 'دلع نفسي', icon: '💖' },
  { id: 'other', name: 'مناسبة أخرى', icon: '✨' }
];

// ألوان الشريط
const ribbonColors = [
  { id: 'red', name: 'أحمر', code: '#EF4444' },
  { id: 'pink', name: 'وردي', code: '#F472B6' },
  { id: 'gold', name: 'ذهبي', code: '#FBBF24' },
  { id: 'silver', name: 'فضي', code: '#9CA3AF' },
  { id: 'purple', name: 'بنفسجي', code: '#8B5CF6' },
  { id: 'blue', name: 'أزرق', code: '#3B82F6' }
];

// رسائل الهدايا المقترحة
const suggestedMessages = [
  'أتمنى لك يوماً جميلاً',
  'أنت الأجمل دائماً',
  'هدية متواضعة تعبر عن حبي',
  'كل عام وأنت بخير',
  'بمناسبة نجاحك الرائع',
  'لأغلى صديقة',
  'دلع نفسك شوي',
  'استحقي الأفضل دائماً'
];

const CustomBoxPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  
  // حالة البوكس المخصص
  const [step, setStep] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [packaging, setPackaging] = useState('standard');
  const [occasion, setOccasion] = useState('');
  const [ribbonColor, setRibbonColor] = useState('pink');
  const [message, setMessage] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [boxName, setBoxName] = useState('بوكسي المخصص');
  const [isGift, setIsGift] = useState(false);
  const [showMessageSuggestions, setShowMessageSuggestions] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // حساب السعر الإجمالي - بالدولار
  const productsTotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);
  const packagingPrice = packagingOptions.find(p => p.id === packaging)?.price || 0;
  const totalPrice = productsTotal + packagingPrice;

  // الفئات المتاحة
  const categories = ['all', ...new Set(availableProducts.map(p => p.category))];

  // فلترة المنتجات
  const filteredProducts = availableProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.includes(searchQuery) || product.description.includes(searchQuery);
    return matchesCategory && matchesSearch && product.inStock;
  });

  // إضافة منتج
  const addProduct = (product) => {
    if (!selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts([...selectedProducts, product]);
      toast.success(`تمت إضافة ${product.name} إلى البوكس`, {
        position: "bottom-center",
        autoClose: 2000,
        icon: '🎁'
      });
    } else {
      toast.info('المنتج مضاف بالفعل', {
        position: "bottom-center",
        autoClose: 2000
      });
    }
  };

  // إزالة منتج
  const removeProduct = (productId) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
    toast.info('تمت إزالة المنتج من البوكس', {
      position: "bottom-center",
      autoClose: 2000
    });
  };

  // إضافة رسالة مقترحة
  const addSuggestedMessage = (msg) => {
    setCustomMessage(msg);
    setShowMessageSuggestions(false);
  };

  // حفظ البوكس
  const saveBox = () => {
    if (selectedProducts.length === 0) {
      toast.warning('الرجاء اختيار منتج واحد على الأقل', {
        position: "bottom-center",
        autoClose: 3000
      });
      return;
    }
    
    setIsSaved(true);
    toast.success('تم حفظ البوكس المخصص', {
      position: "bottom-center",
      autoClose: 2000
    });
  };

  // إضافة إلى السلة - مع التحقق من تسجيل الدخول
  const addToCartHandler = () => {
    // ✅ التحقق من تسجيل الدخول
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً لإضافة البوكسات إلى السلة');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    if (selectedProducts.length === 0) {
      toast.warning('الرجاء اختيار منتج واحد على الأقل', {
        position: "bottom-center",
        autoClose: 3000
      });
      return;
    }

    addToCart({
      id: 'custom-' + Date.now(),
      name: boxName,
      price: totalPrice,
      image: selectedProducts[0]?.image,
      brand: 'LILIES',
      quantity: 1,
      custom: true,
      products: selectedProducts,
      packaging,
      occasion,
      message: customMessage,
      ribbonColor
    });

    toast.success('تمت إضافة البوكس المخصص إلى السلة', {
      position: "bottom-center",
      autoClose: 2000,
      icon: '🎁'
    });

    setTimeout(() => navigate('/checkout'), 1500);
  };

  // التقدم إلى الخطوة التالية
  const nextStep = () => {
    if (step === 1 && selectedProducts.length === 0) {
      toast.warning('الرجاء اختيار منتج واحد على الأقل', {
        position: "bottom-center",
        autoClose: 3000
      });
      return;
    }
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  // العودة للخطوة السابقة
  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <ToastContainer rtl={true} theme="colored" />
      
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* عنوان الصفحة الفاخر */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block relative mb-4">
              <LilyIcon className="w-16 h-16 text-[#f78b9b]/20 absolute -top-4 -right-4 animate-pulse" />
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative z-10"
              >
                <span className="text-7xl filter drop-shadow-lg">✨</span>
              </motion.div>
            </div>
            <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-3">
              صممي <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">بوكسك</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              أنتِ المصممة... اختاري منتجاتك المفضلة وأضيفي لمساتك الخاصة لتحصلي على بوكس فريد يعبر عن شخصيتك
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-6"></div>
          </motion.div>

          {/* شريط التقدم */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      step >= s
                        ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {step > s ? <FaCheck /> : s}
                  </motion.div>
                  {s < 4 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      step > s ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 px-2">
              <span className="text-xs text-gray-400">اختيار المنتجات</span>
              <span className="text-xs text-gray-400">التغليف</span>
              <span className="text-xs text-gray-400">اللمسات الأخيرة</span>
              <span className="text-xs text-gray-400">المراجعة</span>
            </div>
          </div>

          {/* الخطوة 1: اختيار المنتجات */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* قائمة المنتجات المتاحة */}
                <div className="lg:col-span-2">
                  <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6">
                    <h2 className="text-2xl font-light text-gray-800 mb-6">
                      اختاري <span className="font-bold text-[#f78b9b]">منتجاتك</span>
                    </h2>

                    {/* بحث وتصفية */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="ابحثي عن منتج..."
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                      />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                      >
                        <option value="all">جميع الفئات</option>
                        {categories.filter(c => c !== 'all').map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    {/* شبكة المنتجات */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto p-2">
                      {filteredProducts.map((product) => (
                        <motion.div
                          key={product.id}
                          whileHover={{ y: -5 }}
                          className={`relative bg-white rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            selectedProducts.find(p => p.id === product.id)
                              ? 'border-[#f78b9b] shadow-lg'
                              : 'border-gray-100 hover:border-[#f78b9b]/50'
                          }`}
                          onClick={() => addProduct(product)}
                        >
                          <div className="relative h-32 overflow-hidden">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-lg">
                              {product.icon}
                            </div>
                            {product.popular && (
                              <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-[10px] px-2 py-0.5 rounded-full">
                                الأكثر طلباً
                              </div>
                            )}
                          </div>
                          <div className="p-3">
                            <h3 className="text-sm font-medium text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
                            <p className="text-xs text-gray-400 mb-2">{product.category}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-[#f78b9b]">${product.price}</span>
                              {selectedProducts.find(p => p.id === product.id) ? (
                                <span className="text-green-500 text-xs">✓ تم الاختيار</span>
                              ) : (
                                <button className="text-xs text-[#f78b9b] hover:underline">+ إضافة</button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* سلة الاختيارات */}
                <div className="lg:col-span-1">
                  <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 sticky top-24">
                    <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
                      <FaBox className="text-[#f78b9b]" />
                      منتجاتك المختارة ({selectedProducts.length})
                    </h3>

                    {selectedProducts.length > 0 ? (
                      <>
                        <div className="space-y-3 max-h-[400px] overflow-y-auto mb-4">
                          {selectedProducts.map((product) => (
                            <div key={product.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                              <img 
                                src={product.image} 
                                alt={product.name}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <p className="text-xs font-medium text-gray-800">{product.name}</p>
                                <p className="text-xs text-gray-400">${product.price}</p>
                              </div>
                              <button
                                onClick={() => removeProduct(product.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <FaTrash size={12} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-gray-100 pt-4">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-gray-500">المجموع</span>
                            <span className="text-xl font-bold text-[#f78b9b]">${productsTotal}</span>
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={nextStep}
                            className="w-full py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                          >
                            التالي: اختيار التغليف
                          </motion.button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <FaBox className="text-4xl text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-400">لم تختبري أي منتج بعد</p>
                        <p className="text-xs text-gray-300 mt-1">اختاري منتجاتك من القائمة</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* الخطوة 2: اختيار التغليف */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
                <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">
                  اختاري <span className="font-bold text-[#f78b9b]">تغليف</span> بوكسك
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {packagingOptions.map((option) => (
                    <motion.div
                      key={option.id}
                      whileHover={{ y: -5 }}
                      className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                        packaging === option.id
                          ? 'border-[#f78b9b] bg-[#f78b9b]/5'
                          : 'border-gray-100 hover:border-[#f78b9b]/30'
                      }`}
                      onClick={() => setPackaging(option.id)}
                    >
                      <div className="text-4xl mb-3 text-center">{option.icon}</div>
                      <h3 className="text-lg font-medium text-gray-800 mb-1 text-center">{option.name}</h3>
                      <p className="text-xs text-gray-400 text-center mb-2">{option.description}</p>
                      <div className="text-center">
                        {option.price > 0 ? (
                          <span className="text-sm font-bold text-[#f78b9b]">+${option.price}</span>
                        ) : (
                          <span className="text-sm text-green-500">مجاناً</span>
                        )}
                      </div>
                      {packaging === option.id && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#f78b9b] rounded-full flex items-center justify-center">
                          <FaCheck className="text-white text-xs" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={prevStep}
                    className="flex-1 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-medium hover:border-[#f78b9b] hover:text-[#f78b9b] transition-all"
                  >
                    السابق
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="flex-1 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    التالي: اللمسات الأخيرة
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* الخطوة 3: اللمسات الأخيرة */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
                <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">
                  أضيفي <span className="font-bold text-[#f78b9b]">لمساتك</span> الخاصة
                </h2>

                {/* اسم البوكس */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اسم البوكس
                  </label>
                  <input
                    type="text"
                    value={boxName}
                    onChange={(e) => setBoxName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                    placeholder="مثال: بوكس سارة المميز"
                  />
                </div>

                {/* المناسبة */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    المناسبة (اختياري)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {occasionOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setOccasion(opt.id)}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          occasion === opt.id
                            ? 'border-[#f78b9b] bg-[#f78b9b]/5'
                            : 'border-gray-100 hover:border-[#f78b9b]/30'
                        }`}
                      >
                        <div className="text-2xl mb-1">{opt.icon}</div>
                        <p className="text-xs text-gray-600">{opt.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* لون الشريط */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    لون الشريط
                  </label>
                  <div className="flex gap-3">
                    {ribbonColors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setRibbonColor(color.id)}
                        className={`w-10 h-10 rounded-full transition-all ${
                          ribbonColor === color.id ? 'ring-2 ring-offset-2 ring-[#f78b9b] scale-110' : ''
                        }`}
                        style={{ backgroundColor: color.code }}
                      />
                    ))}
                  </div>
                </div>

                {/* رسالة هدية */}
                <div className="mb-6">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <input
                      type="checkbox"
                      checked={isGift}
                      onChange={(e) => setIsGift(e.target.checked)}
                      className="rounded border-gray-300 text-[#f78b9b] focus:ring-[#f78b9b]"
                    />
                    هذه هدية (أضف رسالة)
                  </label>

                  {isGift && (
                    <div className="mt-3">
                      <textarea
                        value={customMessage}
                        onChange={(e) => setCustomMessage(e.target.value)}
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                        placeholder="اكتبي رسالتك هنا..."
                      />
                      
                      <button
                        onClick={() => setShowMessageSuggestions(!showMessageSuggestions)}
                        className="mt-2 text-sm text-[#f78b9b] hover:underline flex items-center gap-1"
                      >
                        <FaMagic />
                        اقتراحات رسائل جاهزة
                      </button>

                      <AnimatePresence>
                        {showMessageSuggestions && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-2 flex flex-wrap gap-2"
                          >
                            {suggestedMessages.map((msg, idx) => (
                              <button
                                key={idx}
                                onClick={() => addSuggestedMessage(msg)}
                                className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-[#f78b9b] hover:text-white transition-colors"
                              >
                                {msg}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={prevStep}
                    className="flex-1 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-medium hover:border-[#f78b9b] hover:text-[#f78b9b] transition-all"
                  >
                    السابق
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={nextStep}
                    className="flex-1 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    التالي: مراجعة البوكس
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* الخطوة 4: مراجعة البوكس */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
                <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">
                  <span className="font-bold text-[#f78b9b]">مراجعة</span> بوكسك المخصص
                </h2>

                {/* معاينة البوكس */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 mb-6 border-2 border-dashed border-[#f78b9b]/30">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{boxName}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsWishlisted(!isWishlisted)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        {isWishlisted ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
                      </button>
                    </div>
                  </div>

                  {/* المنتجات المختارة */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">المنتجات ({selectedProducts.length})</h4>
                    <div className="space-y-2">
                      {selectedProducts.map((p) => (
                        <div key={p.id} className="flex items-center justify-between text-sm">
                          <span>{p.name}</span>
                          <span className="text-[#f78b9b]">${p.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* التغليف */}
                  <div className="mb-4 pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">التغليف: {packagingOptions.find(p => p.id === packaging)?.name}</span>
                      <span className="text-sm text-[#f78b9b]">+${packagingPrice}</span>
                    </div>
                  </div>

                  {/* المناسبة والرسالة */}
                  {occasion && (
                    <div className="mb-4 pt-3 border-t border-gray-100">
                      <span className="text-sm text-gray-600">المناسبة: {occasionOptions.find(o => o.id === occasion)?.name}</span>
                    </div>
                  )}

                  {isGift && customMessage && (
                    <div className="mb-4 pt-3 border-t border-gray-100">
                      <p className="text-sm text-gray-600 italic">"{customMessage}"</p>
                    </div>
                  )}

                  {/* السعر الإجمالي */}
                  <div className="pt-4 border-t-2 border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-gray-800">الإجمالي</span>
                      <span className="text-2xl font-bold text-[#f78b9b]">${totalPrice}</span>
                    </div>
                  </div>
                </div>

                {/* أزرار الإجراءات - مع التحقق من تسجيل الدخول */}
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={saveBox}
                      className="flex-1 py-3 border-2 border-[#f78b9b] text-[#f78b9b] rounded-xl font-medium hover:bg-[#f78b9b]/5 transition-all"
                    >
                      <FaSave className="inline ml-2" />
                      حفظ البوكس
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={addToCartHandler}
                      className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                        !isLoggedIn
                          ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                          : 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-lg'
                      }`}
                      title={!isLoggedIn ? 'يجب تسجيل الدخول أولاً' : ''}
                    >
                      {!isLoggedIn ? (
                        'سجل دخول أولاً'
                      ) : (
                        <>
                          <FaShoppingCart className="inline ml-2" />
                          أضف للسلة
                        </>
                      )}
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={prevStep}
                    className="w-full py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-medium hover:border-[#f78b9b] hover:text-[#f78b9b] transition-all"
                  >
                    تعديل البوكس
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomBoxPage;