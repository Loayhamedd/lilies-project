import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaGift, FaStar, FaHeart, 
  FaRegHeart, FaShare, FaBook, FaBookOpen, FaTags,
  FaCheck, FaClock, FaGift as FaGiftIcon,
  FaGem, FaLeaf, FaRocket, FaPalette
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useBoxes } from '../../../core/context/BoxContext';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const categoryGridBoxes = [
  {
    id: "cherry",
    title: "Cherry Set",
    subtitle: "طقم الكرز",
    arabicTitle: "طقم الكرز",
    image: '/src/assets/products/cherry.jpg',
    icon: "🍒",
    problem: "تحبين رائحة الكرز المنعشة؟",
    solution: "مجموعة متكاملة من منتجات العناية بنكهة الكرز",
    badge: "عالي الجودة",
    price: 149,
    originalPrice: 199,
    rating: 4.8,
    reviews: 128,
    category: 'ready',
    story: 'في بستان الكرز الياباني، حيث تتفتح الأزهار كل ربيع، تختبئ أسرار الجمال. قطفنا لكِ أفضل حبات الكرز لنصنع لكِ مجموعة متكاملة تمنح بشرتك النضارة والإشراقة.',
    storyFull: 'بوكس الكرز مع منتجات العناية المفضلة. يحتوي على ماسك العين بالكرز، كريم مرطب بنكهة الكرز، وزيت تدليك بخلاصة الكرز. جميع المنتجات طبيعية 100% ومناسبة لجميع أنواع البشرة.',
    items: [
      { name: 'ماسك العين بالكرز', quantity: 1, value: 89, description: 'ماسك غني بمستخلص الكرز لترطيب منطقة العين', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'كريم مرطب بنكهة الكرز', quantity: 1, value: 79, description: 'كريم مرطب بخلاصة الكرز لبشرة نضرة', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'زيت تدليك بخلاصة الكرز', quantity: 1, value: 71, description: 'زيت طبيعي للتدليك والاسترخاء', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
    ],
    inStock: true,
    featured: true,
    benefits: ['ترطيب عميق', 'مضاد للأكسدة', 'مناسب لجميع أنواع البشرة'],
    timeNeeded: '٢٠ دقيقة',
    occasions: ['عيد ميلاد', 'هدية رومانسية'],
    ingredients: ['مستخلص الكرز', 'فيتامين E', 'زبدة الشيا', 'زيت جوز الهند'],
    sku: 'BOX-CH-001',
    tags: ['كرز', 'عناية بالبشرة', 'هدية رومانسية'],
    brand: 'LILIES',
    gallery: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1570179539642-a0cd9eea5d9b?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: "strawberry",
    title: "Strawberry Set",
    subtitle: "بوكس الفراولة",
    arabicTitle: "طقم الفراولة",
    image: '/src/assets/products/strawberry.jpg',
    icon: "🍓",
    problem: "بشرتك تحتاج انتعاش؟",
    solution: "منتجات الفراولة الغنية بفيتامين C لتفتيح البشرة",
    badge: "عالي الجودة",
    price: 169,
    originalPrice: 229,
    rating: 4.9,
    reviews: 156,
    category: 'ready',
    story: 'من حقول الفراولة العضوية، نقدم لكِ مجموعة غنية بفيتامين C لتمنح بشرتك الإشراقة والحيوية. انتعاش يدوم طوال اليوم.',
    storyFull: 'بوكس الفراولة مع منتجات العناية المفضلة. يحتوي على سيروم الفراولة، كريم نهار بالفراولة، وتونر الفراولة. جميع المنتجات غنية بفيتامين C لتفتيح البشرة.',
    items: [
      { name: 'سيروم الفراولة', quantity: 1, value: 99, description: 'سيروم مركز بفيتامين C لتفتيح البشرة', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'كريم نهار بالفراولة', quantity: 1, value: 89, description: 'كريم نهاري بحماية SPF', image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'تونر الفراولة', quantity: 1, value: 71, description: 'تونر منعش لتنقية البشرة', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
    ],
    inStock: true,
    featured: true,
    benefits: ['تفتيح البشرة', 'غني بفيتامين C', 'انتعاش فوري'],
    timeNeeded: '١٥ دقيقة',
    occasions: ['هدية صديقات', 'عناية يومية'],
    ingredients: ['مستخلص الفراولة', 'فيتامين C', 'حمض الهيالورونيك', 'ألوفيرا'],
    sku: 'BOX-ST-002',
    tags: ['فراولة', 'عناية يومية', 'تفتيح'],
    brand: 'LILIES',
    gallery: [
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: "teddy",
    title: "Teddy Bear Box",
    subtitle: "بوكس الدبدوب",
    arabicTitle: "بوكس الدبدوب",
    image: "/src/assets/products/teddy.png",
    icon: "🧸",
    problem: "تبحثين عن هدية حلوة؟",
    solution: "بوكس الدبدوب مع منتجات العناية المفضلة",
    badge: "عالي الجودة",
    price: 199,
    originalPrice: 279,
    rating: 4.7,
    reviews: 89,
    category: 'ready',
    story: 'دبدوب صغير يروي حكاية عن الحنان والعناية. مجموعة لطيفة ومناسبة للبشرة الحساسة، مع دبدوب قطيفة يصبح صديق طفلك المفضل.',
    storyFull: 'بوكس الدبدوب مع منتجات العناية المفضلة. يحتوي على لوشن جسم معطر، شامبو لطيف، كريم أطفال، ودبدوب صغير قطيفة. جميع المنتجات لطيفة ومناسبة للأطفال.',
    items: [
      { name: 'لوشن جسم معطر', quantity: 1, value: 89, description: 'لوشن خفيف برائحة منعشة', image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'شامبو لطيف', quantity: 1, value: 69, description: 'شامبو خالٍ من الدموع', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca0e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'كريم أطفال', quantity: 1, value: 59, description: 'كريم مرطب للبشرة الحساسة', image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'دبدوب صغير', quantity: 1, value: 62, description: 'دبدوب قطيفة ناعم', image: 'https://images.unsplash.com/photo-1545558014-9b2b8d13c6a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
    ],
    inStock: true,
    featured: true,
    benefits: ['لطيف على البشرة', 'خالي من العطور', 'مناسب للأطفال'],
    timeNeeded: '١٠ دقائق',
    occasions: ['هدية أطفال', 'للعناية اللطيفة'],
    ingredients: ['مستخلص الشوفان', 'البابونج', 'آذريون', 'زبدة الكاكاو'],
    sku: 'BOX-TD-003',
    tags: ['أطفال', 'عناية لطيفة', 'هدية'],
    brand: 'LILIES',
    gallery: [
      'https://images.unsplash.com/photo-1545558014-9b2b8d13c6a9?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1545558014-9b2b8d13c6a9?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80'
    ]
  }
];

const BoxesPage = () => {
  const { boxes: contextBoxes } = useBoxes();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  
  // ✅ دمج البوكسات من CategoryGrid مع بوكسات السياق
  const allBoxes = [...categoryGridBoxes, ...contextBoxes];
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [showStory, setShowStory] = useState(null);
  const [sortBy, setSortBy] = useState('featured');

  // دالة للتمرير إلى أعلى الصفحة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // تحميل المفضلة من localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('boxFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // حفظ المفضلة في localStorage
  useEffect(() => {
    localStorage.setItem('boxFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // فلترة البوكسات حسب الفئة
  const getFilteredBoxes = () => {
    if (activeCategory === 'all') return allBoxes;
    return allBoxes.filter(box => box.category === activeCategory);
  };

  // ترتيب البوكسات
  const sortBoxes = (boxesToSort) => {
    switch(sortBy) {
      case 'price-asc':
        return [...boxesToSort].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...boxesToSort].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...boxesToSort].sort((a, b) => b.rating - a.rating);
      default:
        return boxesToSort;
    }
  };

  const filteredBoxes = sortBoxes(getFilteredBoxes());

  // دالة لإضافة/إزالة من المفضلة
  const toggleFavorite = (boxId) => {
    if (favorites.includes(boxId)) {
      setFavorites(favorites.filter(id => id !== boxId));
      toast.info('تمت الإزالة من المفضلة', {
        position: "bottom-center",
        autoClose: 2000,
      });
    } else {
      setFavorites([...favorites, boxId]);
      toast.success('تمت الإضافة إلى المفضلة', {
        position: "bottom-center",
        autoClose: 2000,
      });
    }
  };

  //  إضافة إلى السلة مع التحقق من تسجيل الدخول
  const handleAddToCart = (box) => {
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً لإضافة البوكسات إلى السلة', {
        position: "bottom-center",
        autoClose: 2000,
      });
      setTimeout(() => window.location.href = '/login', 1500);
      return;
    }

    addToCart({
      id: box.id,
      name: box.title,
      price: box.price,
      image: box.image,
      brand: box.brand || 'LILIES',
      quantity: 1
    });
    toast.success('تمت الإضافة إلى السلة', {
      position: "bottom-center",
      autoClose: 2000,
    });
  };

  // حساب التوفير
  const calculateSavings = (original, current) => {
    if (!original) return 0;
    return Math.round(((original - current) / original) * 100);
  };

  // التمرير إلى أعلى الصفحة عند تحميل الصفحة
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ToastContainer rtl={true} theme="colored" />
      
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
        <div className="container mx-auto px-6 lg:px-12">
          
          {/* قسم لماذا بوكسات LILIES فريدة؟ */}
          <div className="text-center mb-16">
            <div className="inline-block relative mb-6">
              <LilyIcon className="w-20 h-20 text-[#f78b9b]/20 absolute -top-6 -right-6 animate-pulse" />
              <div className="relative z-10">
                <span className="text-7xl filter drop-shadow-lg transform hover:scale-110 transition-transform duration-300">🎁</span>
              </div>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-4">
              لماذا <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">بوكسات LILIES</span> فريدة؟
            </h1>
            
            <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed mb-6">
              اكتشفي مجموعتنا المختارة بعناية من بوكسات العناية. كل بوكس يحكي قصة فريدة 
              ويجمع أفضل المنتجات لتجربة جمال استثنائية.
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
          </div>

          {/* قسم المميزات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f78b9b]/20 to-[#FFDAB9]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaGem className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">توفير يصل إلى ٣٠٪</h3>
              <p className="text-sm text-gray-500 leading-relaxed">اشتري البوكس ووفري مقارنة بشراء المنتجات منفردة</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f78b9b]/20 to-[#FFDAB9]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">منتجات أصلية ١٠٠٪</h3>
              <p className="text-sm text-gray-500 leading-relaxed">جميع منتجاتنا أصلية ومضمونة من أفضل الماركات</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f78b9b]/20 to-[#FFDAB9]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaRocket className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">تغليف فاخر</h3>
              <p className="text-sm text-gray-500 leading-relaxed">كل بوكس يأتي في تغليف أنيق يصلح للإهداء الفوري</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f78b9b]/20 to-[#FFDAB9]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaPalette className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">تصميمك الخاص</h3>
              <p className="text-sm text-gray-500 leading-relaxed">يمكنك تخصيص بوكسك بمنتجاتك المفضلة</p>
            </div>
          </div>

          {/* شريط التصنيفات والترتيب */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === 'all'
                    ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg shadow-[#f78b9b]/30'
                    : 'bg-white text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] border border-gray-200'
                }`}
              >
                📚 الكل
              </button>
              <button
                onClick={() => setActiveCategory('ready')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === 'ready'
                    ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg shadow-[#f78b9b]/30'
                    : 'bg-white text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] border border-gray-200'
                }`}
              >
                🎁 جاهزة
              </button>
              <button
                onClick={() => setActiveCategory('routines')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === 'routines'
                    ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg shadow-[#f78b9b]/30'
                    : 'bg-white text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] border border-gray-200'
                }`}
              >
                🌅 روتين
              </button>
              <button
                onClick={() => setActiveCategory('custom')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === 'custom'
                    ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg shadow-[#f78b9b]/30'
                    : 'bg-white text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b] border border-gray-200'
                }`}
              >
                ✨ مخصص
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="featured">ترتيب: مميز</option>
              <option value="price-asc">السعر: من الأقل</option>
              <option value="price-desc">السعر: من الأعلى</option>
              <option value="rating">التقييم</option>
            </select>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
              <div className="text-2xl font-bold text-[#f78b9b]">{allBoxes.length}</div>
              <div className="text-xs text-gray-500">بوكس متاح</div>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
              <div className="text-2xl font-bold text-[#f78b9b]">{favorites.length}</div>
              <div className="text-xs text-gray-500">في مفضلتك</div>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
              <div className="text-2xl font-bold text-[#f78b9b]">٢٥٪</div>
              <div className="text-xs text-gray-500">متوسط التوفير</div>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
              <div className="text-2xl font-bold text-[#f78b9b]">
                {(allBoxes.reduce((sum, b) => sum + (b.rating || 0), 0) / allBoxes.length || 4.8).toFixed(1)}
              </div>
              <div className="text-xs text-gray-500">تقييم العملاء</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBoxes.map((box) => (
              <BoxCard 
                key={box.id} 
                box={box} 
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                calculateSavings={calculateSavings}
                showStory={showStory}
                setShowStory={setShowStory}
                handleAddToCart={handleAddToCart}
                isLoggedIn={isLoggedIn}
              />
            ))}
          </div>

          {/* إذا لم توجد نتائج */}
          {filteredBoxes.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">لا توجد بوكسات</h3>
              <p className="text-gray-500">لا توجد بوكسات في هذا التصنيف حالياً</p>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link
              to="/custom-box"
              onClick={scrollToTop}
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-2xl hover:shadow-[#f78b9b]/40 transition-all hover:scale-105 group"
            >
              <span className="text-lg">صممي بوكسك المخصص</span>
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

const BoxCard = ({ box, favorites, toggleFavorite, calculateSavings, showStory, setShowStory, handleAddToCart, isLoggedIn }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHeartHovered, setIsHeartHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const savings = box.originalPrice ? calculateSavings(box.originalPrice, box.price) : 0;
  const isStoryShown = showStory === box.id;
  
  const fallbackImage = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80';
  
  return (
    <div
      className="relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-3xl transition-all duration-500 ease-in-out ${
        isHovered ? 'opacity-100 blur-xl scale-105' : 'opacity-0'
      }`}></div>
      
      <div className={`relative bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 h-full flex flex-col transition-all duration-500 ease-in-out ${
        isHovered ? 'shadow-2xl' : ''
      }`}>
        
        {/* صورة البوكس - مع معالجة الأخطاء */}
        <div className="relative h-56 overflow-hidden bg-gray-50 flex-shrink-0">
          <img
            src={imageError ? fallbackImage : (box.image || fallbackImage)}
            alt={box.title}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-in-out ${
              isHovered ? 'scale-110' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          
          <div className={`absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white transition-all duration-500 ease-in-out ${
            isHovered ? 'rotate-12 scale-110' : ''
          }`}>
            {box.icon || '🎁'}
          </div>
          
          {/* شارة الجودة */}
          {box.badge && (
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-white/95 backdrop-blur-sm text-[#FFB6C1] text-xs px-3 py-1.5 rounded-full shadow-lg border border-[#FFB6C1]/20 font-medium">
                ⭐ {box.badge}
              </span>
            </div>
          )}
          
          {/* شارة التقييم (إذا لم توجد شارة الجودة) */}
          {!box.badge && (
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1 shadow-lg">
              <FaStar className="text-yellow-400 text-xs" />
              <span className="text-xs font-medium text-gray-700">{box.rating || 4.8}</span>
              <span className="text-xs text-gray-400">({box.reviews || 0})</span>
            </div>
          )}
          
          {!box.inStock && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <span className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-medium">غير متوفر</span>
            </div>
          )}
          
          <div className="absolute bottom-4 right-4 left-4">
            <h3 className="text-2xl font-bold text-white mb-1">{box.title}</h3>
            <p className="text-white/90 text-sm">{box.subtitle || box.arabicTitle}</p>
          </div>
          
          <button
            onClick={() => toggleFavorite(box.id)}
            onMouseEnter={() => setIsHeartHovered(true)}
            onMouseLeave={() => setIsHeartHovered(false)}
            className={`absolute bottom-4 left-4 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out ${
              favorites.includes(box.id)
                ? 'bg-red-500 text-white scale-110'
                : isHeartHovered
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-red-500 hover:text-white hover:scale-110'
            }`}
          >
            {(favorites.includes(box.id) || isHeartHovered) ? (
              <FaHeart size={14} className="animate-pulse" />
            ) : (
              <FaRegHeart size={14} />
            )}
          </button>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <div className="mb-3 min-h-[80px]">
            <button
              onClick={() => setShowStory(isStoryShown ? null : box.id)}
              className="flex items-center gap-2 text-[#f78b9b] mb-1 transition-colors duration-300"
            >
              {isStoryShown ? <FaBookOpen size={14} /> : <FaBook size={14} />}
              <span className="text-xs font-medium">اقرأي القصة كاملة</span>
            </button>
            
            {isStoryShown ? (
              <p className="text-gray-600 text-xs leading-relaxed bg-[#f78b9b]/5 p-2 rounded-xl transition-all duration-300">
                {box.storyFull || box.story || box.solution || 'قصة جميلة تنتظرك...'}
              </p>
            ) : (
              <p className="text-gray-600 text-xs leading-relaxed border-r-3 border-[#f78b9b] pr-2 italic line-clamp-2">
                {box.problem || box.story || 'قصة جميلة تنتظرك...'}
              </p>
            )}
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3 min-h-[44px]">
            {(box.benefits || ['جودة عالية', 'منتجات أصلية']).map((benefit, idx) => (
              <span key={idx} className="text-[10px] bg-[#f78b9b]/10 text-[#f78b9b] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <FaCheck size={8} />
                {benefit}
              </span>
            ))}
          </div>
          
          <div className={`transition-all duration-500 ease-in-out overflow-hidden mb-2 ${
            isHovered ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <h4 className="text-[10px] font-medium text-gray-500 mb-1 flex items-center gap-1">
              <FaTags size={10} />
              المحتويات:
            </h4>
            {box.items?.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-[10px]">
                <span className="text-gray-600 truncate max-w-[100px]">{item.name}</span>
                <span className="text-gray-400 bg-gray-100 px-1 py-0.5 rounded-full">{item.quantity}x</span>
              </div>
            ))}
            {box.items && box.items.length > 2 && (
              <p className="text-[10px] text-gray-400 mt-1">+{box.items.length - 2} منتجات أخرى</p>
            )}
          </div>
          
          <div className="flex flex-wrap items-center gap-1 mb-3 min-h-[36px]">
            <span className="text-[10px] bg-[#f78b9b]/10 text-[#f78b9b] px-2 py-1 rounded-full flex items-center gap-1">
              <FaClock size={10} />
              {box.timeNeeded || '١٥ دقيقة'}
            </span>
            {box.occasions?.slice(0, 1).map((occasion, idx) => (
              <span key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {occasion}
              </span>
            ))}
            {box.occasions && box.occasions.length > 1 && (
              <span className="text-[10px] text-gray-400">+{box.occasions.length - 1}</span>
            )}
          </div>
          
          <div className="mt-auto">
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold text-[#f78b9b]">${box.price}</span>
                  {savings > 0 && (
                    <span className="text-[10px] bg-green-100 text-green-600 px-1 py-0.5 rounded-full font-medium">
                      -{savings}%
                    </span>
                  )}
                </div>
                {box.originalPrice && (
                  <span className="text-[10px] text-gray-400 line-through block">${box.originalPrice}</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* ✅ زر أضف للسلة مع التحقق من تسجيل الدخول */}
              <button
                onClick={() => handleAddToCart(box)}
                disabled={!box.inStock}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-300 ease-in-out ${
                  !isLoggedIn
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : box.inStock
                      ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-md hover:scale-105'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                title={!isLoggedIn ? 'يجب تسجيل الدخول أولاً' : ''}
              >
                {!isLoggedIn ? 'سجل دخول أولاً' : (box.inStock ? 'أضف للسلة' : 'غير متوفر')}
              </button>
              
              <Link
                to={`/box/${box.id}`}
                onClick={() => window.scrollTo(0, 0)}
                className="px-3 py-2 border border-[#f78b9b] text-[#f78b9b] rounded-lg text-xs font-medium hover:bg-[#f78b9b] hover:text-white transition-all duration-300 ease-in-out hover:scale-105"
              >
                التفاصيل
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoxesPage;