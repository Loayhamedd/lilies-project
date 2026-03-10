import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUser, FaShoppingBag, FaHeart, FaMapMarkerAlt, 
  FaSignOutAlt, FaRegHeart, FaEdit, FaTrash, 
  FaPlus, FaCheck, FaHome, FaBriefcase,
  FaMapMarker, FaArrowRight, FaKey, FaEnvelope,
  FaBell, FaCreditCard,
  FaStore, FaBox, FaStar,
  FaRegBell, FaRegEnvelope, FaShoppingCart,
  FaSpinner, FaCheckCircle, FaMinus, FaPlus as FaPlusIcon
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useAuth } from '../../../core/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

// تعريف animations مباشرة في الملف
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const StatCard = ({ value, label, icon: Icon, color = "primary" }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/50 p-4 text-center hover:shadow-md transition-all"
  >
    <div className={`text-2xl font-bold text-${color} mb-1`}>{value}</div>
    <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
      <Icon className="text-gray-400" size={12} />
      {label}
    </div>
  </motion.div>
);

const ProfileField = ({ label, value, icon: Icon, isEditing, onChange }) => (
  <div className="space-y-2">
    <label className="block text-xs font-medium text-gray-500 flex items-center gap-1">
      <Icon size={12} className="text-gray-400" />
      {label}
    </label>
    {isEditing ? (
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-2 focus:ring-[#f78b9b]/20 transition-all"
        placeholder={label}
      />
    ) : (
      <div className="px-4 py-3 bg-gray-50/50 rounded-xl text-gray-800 font-medium">
        {value}
      </div>
    )}
  </div>
);

const OrderCard = ({ order }) => {
  const statusColors = {
    'تم التوصيل': 'bg-green-50 text-green-600 border-green-200',
    'قيد التوصيل': 'bg-blue-50 text-blue-600 border-blue-200',
    'قيد المعالجة': 'bg-yellow-50 text-yellow-600 border-yellow-200',
  };

  return (
    <motion.div 
      whileHover={{ x: -4 }}
      className="group border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all hover:border-[#f78b9b]/30 bg-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <FaShoppingBag className="text-[#f78b9b]" size={18} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">رقم الطلب</p>
            <p className="font-bold text-gray-800">{order.id}</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">التاريخ</p>
            <p className="text-sm text-gray-600">{order.date}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">عدد المنتجات</p>
            <p className="text-sm text-gray-600">{order.items}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">المجموع</p>
            <p className="font-bold text-[#f78b9b]">${order.total}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className={`px-4 py-1.5 rounded-full text-xs font-medium border ${statusColors[order.status] || 'bg-gray-50 text-gray-600 border-gray-200'}`}>
            {order.status}
          </span>
          <Link 
            to={`/order/${order.id}`}
            className="text-sm text-[#f78b9b] hover:text-[#ff9eb0] flex items-center gap-1 font-medium"
          >
            التفاصيل
            <FaArrowRight className="rotate-180" size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const AddressCard = ({ address, onSetDefault, onDelete }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className={`relative border rounded-2xl p-5 transition-all bg-white ${
      address.isDefault 
        ? 'border-[#f78b9b] shadow-md' 
        : 'border-gray-100 hover:border-[#f78b9b]/30 hover:shadow-md'
    }`}
  >
    {address.isDefault && (
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#f78b9b] rounded-full flex items-center justify-center text-white shadow-lg">
        <FaCheck size={12} />
      </div>
    )}
    
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
          address.isDefault ? 'bg-[#f78b9b] text-white' : 'bg-gray-100 text-gray-600'
        }`}>
          <address.icon size={18} />
        </div>
        <div>
          <h4 className="font-semibold text-gray-800">{address.type}</h4>
          <p className="text-xs text-gray-400">{address.address}</p>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button 
          onClick={() => onDelete(address.id)}
          className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-red-500 hover:text-white transition-all"
        >
          <FaTrash size={14} />
        </button>
      </div>
    </div>
    
    {address.details && (
      <p className="text-sm text-gray-600 mr-13">{address.details}</p>
    )}
    
    {!address.isDefault && (
      <button
        onClick={() => onSetDefault(address.id)}
        className="mt-3 text-xs text-[#f78b9b] hover:text-[#ff9eb0] font-medium flex items-center gap-1"
      >
        <FaCheck size={10} />
        تعيين كعنوان افتراضي
      </button>
    )}
  </motion.div>
);

const FavoriteCard = ({ item, onRemove }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    
    // محاكاة إضافة إلى السلة
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(true);
      
      toast.success(`تمت إضافة ${item.name} إلى السلة`, {
        position: "top-center",
        autoClose: 2000,
        className: 'font-cairo'
      });
      
      setTimeout(() => setShowSuccess(false), 2000);
    }, 1000);
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all bg-white"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* زر الحذف */}
        <button 
          onClick={() => onRemove(item.id)}
          className="absolute top-3 left-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:bg-red-500 hover:text-white transition-all shadow-lg opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
        >
          <FaTrash size={14} />
        </button>

        {/* شارة السعر */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <span className="font-bold text-[#f78b9b]">${item.price}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-1 text-right">{item.name}</h3>
        
        {/* منتقي الكمية - بحجم مناسب */}
        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-1 mb-4">
          <button
            onClick={decreaseQuantity}
            className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-all"
          >
            <FaMinus size={14} />
          </button>
          
          <span className="font-semibold text-gray-800 min-w-[40px] text-center text-lg">
            {quantity}
          </span>
          
          <button
            onClick={increaseQuantity}
            className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-all"
          >
            <FaPlusIcon size={14} />
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding || showSuccess}
          className={`w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
            showSuccess
              ? 'bg-green-500 text-white'
              : isAdding
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-lg hover:scale-[1.02]'
          }`}
        >
          {showSuccess ? (
            <>
              <FaCheckCircle className="animate-bounce" size={18} />
              <span>تمت الإضافة</span>
            </>
          ) : isAdding ? (
            <>
              <FaSpinner className="animate-spin" size={18} />
              <span>جاري الإضافة</span>
            </>
          ) : (
            <>
              <FaShoppingCart size={18} />
              <span>أضف إلى السلة (${(item.price * quantity).toFixed(2)})</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

const AccountPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  const [userData, setUserData] = useState({
    name: user?.name || 'سارة أحمد',
    email: user?.email || 'sara.ahmed@email.com',
    phone: user?.phone || '+966 50 123 4567',
    birthDate: '15 مايو 1995',
    gender: 'أنثى',
    memberSince: 'يناير 2024'
  });

  const [orders] = useState([
    { id: '#LIL-001', date: '15 فبراير 2024', total: 327, status: 'تم التوصيل', items: 3 },
    { id: '#LIL-002', date: '3 مارس 2024', total: 189, status: 'قيد التوصيل', items: 2 },
    { id: '#LIL-003', date: '22 مارس 2024', total: 446, status: 'قيد المعالجة', items: 4 },
  ]);

  const [addresses, setAddresses] = useState([
    { 
      id: 1, 
      type: 'المنزل', 
      address: 'الرياض، حي النرجس، شارع الأمير مشعل', 
      details: 'بناء ٥، شقة ٢٠٢',
      isDefault: true,
      icon: FaHome
    },
    { 
      id: 2, 
      type: 'العمل', 
      address: 'الرياض، طريق الملك فهد، برج العنود', 
      details: 'الدور ١٥، مكتب ١٥٠٢',
      isDefault: false,
      icon: FaBriefcase
    },
  ]);

  const [favorites, setFavorites] = useState([
    { id: 1, name: 'ماسك العين بالكرز', price: 149, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
    { id: 2, name: 'سيروم فيتامين C', price: 129, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
    { id: 3, name: 'مرطب الشفاه المغذي', price: 79, image: 'https://images.unsplash.com/photo-1599733589046-3471b5f9c9e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
    { id: 4, name: 'كريم الليل المرطب', price: 199, image: 'https://images.unsplash.com/photo-1617897903246-719242758c84?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
  ]);

  const [notifications] = useState([
    { id: 1, title: 'تم توصيل طلبك', message: 'تم توصيل الطلب #LIL-001 بنجاح', time: 'منذ ساعة', read: false },
    { id: 2, title: 'عرض خاص', message: 'خصم 20% على منتجات العناية', time: 'منذ 3 ساعات', read: true },
  ]);

  const handleLogout = () => {
    toast.success('تم تسجيل الخروج بنجاح', {
      position: "top-center",
      autoClose: 2000,
      className: 'font-cairo'
    });
    setTimeout(() => {
      logout();
      navigate('/');
    }, 2000);
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast.success('تم تحديث الملف الشخصي بنجاح', {
      position: "top-center",
      autoClose: 3000,
      className: 'font-cairo'
    });
  };

  const handleAddAddress = () => {
    const newAddress = {
      id: addresses.length + 1,
      type: 'عنوان جديد',
      address: 'الرياض، المملكة العربية السعودية',
      details: '',
      isDefault: false,
      icon: FaMapMarker
    };
    setAddresses([...addresses, newAddress]);
    toast.success('تم إضافة عنوان جديد', {
      position: "top-center",
      autoClose: 3000,
      className: 'font-cairo'
    });
  };

  const handleDeleteAddress = (id) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    toast.success('تم حذف العنوان', {
      position: "top-center",
      autoClose: 3000,
      className: 'font-cairo'
    });
  };

  const handleSetDefaultAddress = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
    toast.success('تم تعيين العنوان الافتراضي', {
      position: "top-center",
      autoClose: 3000,
      className: 'font-cairo'
    });
  };

  const handleRemoveFromFavorites = (id) => {
    setFavorites(favorites.filter(item => item.id !== id));
    toast.success('تمت الإزالة من المفضلة', {
      position: "top-center",
      autoClose: 3000,
      className: 'font-cairo'
    });
  };

  return (
    <>
      <ToastContainer 
        position="top-center"
        rtl={true}
        theme="colored"
        className="font-cairo"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 via-white to-[#FFDAB9]/5 pt-28 pb-16">
        <div className="container mx-auto px-6 lg:px-12">
          
          {/* رأس الصفحة */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] blur-2xl opacity-20 rounded-full" />
              <LilyIcon className="relative w-16 h-16 text-[#f78b9b] mx-auto mb-4" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-2">
              حسابي <span className="font-bold bg-gradient-to-l from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">الشخصي</span>
            </h1>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mt-6"
            >
              <StatCard value={orders.length} label="الطلبات" icon={FaShoppingBag} />
              <StatCard value={favorites.length} label="المفضلة" icon={FaHeart} />
              <StatCard value={addresses.length} label="العناوين" icon={FaMapMarkerAlt} />
            </motion.div>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* القائمة الجانبية */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-80"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-6 sticky top-28">
                {/* صورة المستخدم */}
                <div className="text-center mb-6">
                  <div className="relative w-28 h-28 mx-auto mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-full blur-md opacity-50" />
                    <div className="relative w-28 h-28 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                      {userData.name.charAt(0)}
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute bottom-0 right-0 w-9 h-9 bg-white rounded-xl shadow-lg flex items-center justify-center text-[#f78b9b] hover:bg-[#f78b9b] hover:text-white transition-all border-2 border-white"
                    >
                      <FaEdit size={14} />
                    </motion.button>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{userData.name}</h3>
                  <p className="text-sm text-gray-400 flex items-center justify-center gap-1 mt-1">
                    <FaRegEnvelope size={12} />
                    {userData.email}
                  </p>
                  <p className="text-xs text-gray-300 mt-2">
                    عضو منذ {userData.memberSince}
                  </p>
                </div>

                {/* قائمة التنقل */}
                <nav className="space-y-2">
                  {[
                    { id: 'profile', icon: FaUser, label: 'الملف الشخصي' },
                    { id: 'orders', icon: FaShoppingBag, label: 'طلباتي', count: orders.length },
                    { id: 'favorites', icon: FaHeart, label: 'المفضلة', count: favorites.length },
                    { id: 'addresses', icon: FaMapMarkerAlt, label: 'العناوين' },
                    { id: 'notifications', icon: FaRegBell, label: 'الإشعارات', count: notifications.filter(n => !n.read).length },
                  ].map((item) => (
                    <motion.button
                      key={item.id}
                      whileHover={{ x: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-right ${
                        activeTab === item.id
                          ? 'bg-gradient-to-l from-[#f78b9b] to-[#FFDAB9] text-white shadow-md'
                          : 'text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b]'
                      }`}
                    >
                      <item.icon size={16} />
                      <span className="flex-1 text-right">{item.label}</span>
                      {item.count > 0 && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          activeTab === item.id
                            ? 'bg-white/20 text-white'
                            : 'bg-[#f78b9b]/10 text-[#f78b9b]'
                        }`}>
                          {item.count}
                        </span>
                      )}
                    </motion.button>
                  ))}

                  <hr className="my-4 border-gray-100" />

                  <Link
                    to="/forgot-password"
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b]"
                  >
                    <FaKey size={16} />
                    <span>تغيير كلمة المرور</span>
                  </Link>

                  <Link
                    to="/payment-methods"
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b]"
                  >
                    <FaCreditCard size={16} />
                    <span>طرق الدفع</span>
                  </Link>

                  <motion.button
                    whileHover={{ x: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-red-500 hover:bg-red-50"
                  >
                    <FaSignOutAlt size={16} />
                    <span>تسجيل الخروج</span>
                  </motion.button>
                </nav>
              </div>
            </motion.div>

            {/* المحتوى الرئيسي */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="flex-1"
            >
              <AnimatePresence mode="wait">
                {/* الملف الشخصي */}
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-bold text-gray-800">الملف الشخصي</h2>
                      {!isEditing ? (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setIsEditing(true)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 text-[#f78b9b] rounded-xl hover:from-[#f78b9b] hover:to-[#FFDAB9] hover:text-white transition-all font-medium"
                        >
                          <FaEdit size={14} />
                          تعديل
                        </motion.button>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleSaveProfile}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-xl hover:shadow-lg transition-all font-medium"
                        >
                          <FaCheck size={14} />
                          حفظ
                        </motion.button>
                      )}
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <ProfileField
                        label="الاسم الكامل"
                        value={userData.name}
                        icon={FaUser}
                        isEditing={isEditing}
                        onChange={(e) => setUserData({...userData, name: e.target.value})}
                      />
                      <ProfileField
                        label="البريد الإلكتروني"
                        value={userData.email}
                        icon={FaEnvelope}
                        isEditing={isEditing}
                        onChange={(e) => setUserData({...userData, email: e.target.value})}
                      />
                      <ProfileField
                        label="رقم الجوال"
                        value={userData.phone}
                        icon={FaMapMarker}
                        isEditing={isEditing}
                        onChange={(e) => setUserData({...userData, phone: e.target.value})}
                      />
                      <ProfileField
                        label="تاريخ الميلاد"
                        value={userData.birthDate}
                        icon={FaStar}
                        isEditing={isEditing}
                        onChange={(e) => setUserData({...userData, birthDate: e.target.value})}
                      />
                    </div>
                  </motion.div>
                )}

                {/* الطلبات */}
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">طلباتي</h2>
                    
                    {orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <OrderCard key={order.id} order={order} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FaBox className="mx-auto text-gray-300 text-5xl mb-4" />
                        <p className="text-gray-500 mb-4">لا توجد طلبات سابقة</p>
                        <Link 
                          to="/products"
                          className="inline-flex items-center gap-2 text-[#f78b9b] hover:text-[#ff9eb0] font-medium"
                        >
                          <FaStore size={14} />
                          تسوق الآن
                        </Link>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* المفضلة */}
                {activeTab === 'favorites' && (
                  <motion.div
                    key="favorites"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">المنتجات المفضلة</h2>
                    
                    {favorites.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {favorites.map((item) => (
                          <FavoriteCard 
                            key={item.id} 
                            item={item} 
                            onRemove={handleRemoveFromFavorites}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FaRegHeart className="mx-auto text-gray-300 text-5xl mb-4" />
                        <p className="text-gray-500 mb-4">لم تقم بإضافة أي منتج إلى المفضلة بعد</p>
                        <Link 
                          to="/products"
                          className="inline-flex items-center gap-2 text-[#f78b9b] hover:text-[#ff9eb0] font-medium"
                        >
                          <FaStore size={14} />
                          تصفح المنتجات
                        </Link>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* العناوين */}
                {activeTab === 'addresses' && (
                  <motion.div
                    key="addresses"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">العناوين المحفوظة</h2>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddAddress}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl hover:shadow-lg transition-all font-medium"
                      >
                        <FaPlus size={14} />
                        إضافة عنوان
                      </motion.button>
                    </div>
                    
                    {addresses.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map((addr) => (
                          <AddressCard
                            key={addr.id}
                            address={addr}
                            onSetDefault={handleSetDefaultAddress}
                            onDelete={handleDeleteAddress}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FaMapMarkerAlt className="mx-auto text-gray-300 text-5xl mb-4" />
                        <p className="text-gray-500">لا توجد عناوين محفوظة</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* الإشعارات */}
                {activeTab === 'notifications' && (
                  <motion.div
                    key="notifications"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">الإشعارات</h2>
                    
                    {notifications.length > 0 ? (
                      <div className="space-y-3">
                        {notifications.map((notif) => (
                          <motion.div
                            key={notif.id}
                            whileHover={{ x: -4 }}
                            className={`p-4 rounded-xl border ${
                              notif.read 
                                ? 'border-gray-100 bg-white' 
                                : 'border-[#f78b9b]/20 bg-[#f78b9b]/5'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                notif.read ? 'bg-gray-100' : 'bg-[#f78b9b] text-white'
                              }`}>
                                <FaBell size={16} />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-800">{notif.title}</h4>
                                <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
                                <p className="text-xs text-gray-400 mt-2">{notif.time}</p>
                              </div>
                              {!notif.read && (
                                <div className="w-2 h-2 bg-[#f78b9b] rounded-full" />
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FaRegBell className="mx-auto text-gray-300 text-5xl mb-4" />
                        <p className="text-gray-500">لا توجد إشعارات جديدة</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountPage;