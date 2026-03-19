import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaGift, FaStar, FaHeart, 
  FaRegHeart, FaShare, FaCheck, FaClock,
  FaShoppingCart
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useBoxes } from '../../../core/context/BoxContext';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const BoxesPage = () => {
  const { boxes, loading, error, refreshBoxes } = useBoxes();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredBoxes, setFilteredBoxes] = useState([]);
  const [addingToCart, setAddingToCart] = useState({}); // 🔥 تتبع حالة الإضافة لكل بوكس

  // فلترة البوكسات
  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredBoxes(boxes);
    } else {
      setFilteredBoxes(boxes.filter(box => box.category === activeCategory));
    }
  }, [activeCategory, boxes]);

  // 🔥 دالة إضافة البوكس إلى السلة مع التأثيرات
  const handleAddToCart = (box, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً');
      return;
    }

    // تفعيل حالة التحميل لهذا البوكس
    setAddingToCart(prev => ({ ...prev, [box.id]: true }));

    // إضافة إلى السلة
    addToCart({
      id: box.id,
      name: box.title,
      price: box.price,
      image: box.image,
      brand: box.brand || 'LILIES',
      quantity: 1
    });

    // إظهار رسالة نجاح
    toast.success(`تمت إضافة ${box.title} إلى السلة`);

    // إعادة حالة التحميل بعد ثانية
    setTimeout(() => {
      setAddingToCart(prev => ({ ...prev, [box.id]: false }));
    }, 1000);
  };

  // عرض حالة التحميل
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">جاري تحميل البوكسات...</p>
        </div>
      </div>
    );
  }

  // عرض حالة الخطأ
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😢</div>
          <h2 className="text-2xl font-medium text-gray-800 mb-2">حدث خطأ</h2>
          <p className="text-gray-500 mb-4">{error}</p>
          <button 
            onClick={refreshBoxes}
            className="px-6 py-2 bg-[#f78b9b] text-white rounded-lg hover:bg-[#ff9eb0] transition-colors"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  const categories = [
    { id: 'all', name: 'الكل', icon: '✨' },
    { id: 'ready', name: 'بوكسات جاهزة', icon: '🎁' },
    { id: 'routines', name: 'روتين عناية', icon: '🧴' },
    { id: 'custom', name: 'بوكسات مخصصة', icon: '🎨' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <div className="inline-block relative mb-4">
            <LilyIcon className="w-14 h-14 text-[#f78b9b]/20 absolute -top-5 -right-5 animate-pulse" />
            <div className="relative z-10">
              <span className="text-5xl filter drop-shadow-lg">🎁</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-2">
            البوكسات <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent"><span className='text-2xl'>الجاهزة</span></span>
          </h1>
          
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            بوكسات منسقة خصيصاً لكِ لإطلالة متكاملة
          </p>
          
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        {/* أزرار الفئات */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 ">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-5xl px-6 py-3 rounded-full text-lg font-medium transition-all flex items-center gap-2 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-[#f78b9b]/10 hover:text-[#f78b9b]'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* شبكة البوكسات */}
        {filteredBoxes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBoxes.map((box, index) => (
              <motion.div
                key={box.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 border border-gray-100">
                  
                  {/* صورة البوكس */}
                  <Link to={`/box/${box.id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={box.image || 'https://via.placeholder.com/400'}
                      alt={box.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400';
                      }}
                    />
                    
                    {/* شارة الخصم */}
                    {box.originalPrice && (
                      <div className="absolute top-3 right-3 z-10">
                        <span className="bg-red-500 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">
                          وفر {Math.round(((box.originalPrice - box.price) / box.originalPrice) * 100)}%
                        </span>
                      </div>
                    )}

                    {/* أيقونة البوكس */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-6 z-20">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-2xl shadow-xl flex items-center justify-center text-3xl border-4 border-white">
                        {box.icon || '🎁'}
                      </div>
                    </div>
                  </Link>

                  {/* محتوى البوكس */}
                  <div className="p-6 pt-10 text-center">
                    <Link to={`/box/${box.id}`}>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{box.title}</h3>
                      <p className="text-[#f78b9b] text-sm mb-3">{box.subtitle}</p>
                    </Link>

                    {/* الوقت المستغرق */}
                    <div className="flex items-center justify-center gap-1 text-xs text-gray-400 mb-3">
                      <FaClock size={12} />
                      <span>{box.timeNeeded || '١٥ دقيقة'}</span>
                    </div>

                    {/* السعر */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-[#f78b9b]">${box.price}</span>
                      {box.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${box.originalPrice}</span>
                      )}
                    </div>

                    {/* الأزرار */}
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/box/${box.id}`}
                        className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        التفاصيل
                      </Link>
                      
                      {/* 🔥 زر الإضافة للسلة مع التأثيرات */}
                      <button
                        onClick={(e) => handleAddToCart(box, e)}
                        disabled={addingToCart[box.id]}
                        className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                          addingToCart[box.id]
                            ? 'bg-green-500 text-white scale-105 shadow-lg'
                            : 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-lg hover:scale-105'
                        }`}
                      >
                        {addingToCart[box.id] ? (
                          <span className="flex items-center justify-center gap-2">
                            <FaCheck size={14} />
                            تمت الإضافة
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <FaShoppingCart size={14} />
                            أضف للسلة
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">لا توجد بوكسات</h3>
            <p className="text-gray-500">لا توجد بوكسات في هذه الفئة حالياً</p>
          </div>
        )}

        {/* زر صممي بوكسك المخصص - مع scroll to top */}
        <div className="text-center mt-16">
          <Link
            to="/custom-box"
            onClick={() => window.scrollTo(0, 0)} // 🔥 التمرير إلى أعلى الصفحة
            className="inline-flex items-center gap-2 px-10 py-6 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-105"
          >
            <span className='text-2xl'>صممي بوكسك المخصص</span>
            <FaArrowLeft className="rotate-180 " size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BoxesPage;