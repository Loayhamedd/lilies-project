import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaUser,
  FaShoppingBag,
  FaTruck,
  FaHeart,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaRegHeart,
  FaEdit,
  FaTrash,
  FaPlus,
  FaCheck,
  FaHome,
  FaBriefcase,
  FaMapMarker,
  FaArrowRight,
  FaKey,
  FaEnvelope,
  FaBell,
  FaCreditCard,
  FaBox,
  FaStar,
  FaRegBell,
  FaRegEnvelope,
  FaShoppingCart,
  FaSpinner,
  FaCheckCircle,
  FaMinus,
  FaPlus as FaPlusIcon,
  FaStore,
  FaTimes,
  FaShieldAlt,
  FaUndo,
  FaClock,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LilyIcon from "../../../core/components/ui/LilyIcon";
import { useAuth } from "../../../core/context/AuthContext";
import { getMyOrders, getOrder } from "../../../core/api/orders";
import { updateUser } from "../../../core/api/auth";
import { useCart } from "../../../core/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// مكون بطاقة الإحصائيات
const StatCard = ({ value, label, icon: Icon, loading = false }) => (
  <motion.div
    whileHover={{ y: -2 }}
    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/50 p-4 text-center hover:shadow-md transition-all"
  >
    <div className={`text-2xl font-bold text-[#f78b9b] mb-1`}>
      {loading ? <FaSpinner className="animate-spin mx-auto" /> : value}
    </div>
    <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
      <Icon className="text-gray-400" size={12} />
      {label}
    </div>
  </motion.div>
);

// مكون حقل الملف الشخصي
const ProfileField = ({
  label,
  value,
  icon: Icon,
  isEditing,
  onChange,
  name,
  type = "text",
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-gray-500 flex items-center gap-1">
      <Icon size={14} className="text-gray-400" />
      {label}
    </label>
    {isEditing ? (
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-2 focus:ring-[#f78b9b]/20 transition-all text-base"
        placeholder={label}
      />
    ) : (
      <div className="px-4 py-3 bg-gray-50/50 rounded-xl text-gray-800 font-medium text-base">
        {value || "غير محدد"}
      </div>
    )}
  </div>
);

// مكون النافذة المنبثقة لتفاصيل الطلب
const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) return null;

  const statusColors = {
    delivered: "bg-green-50 text-green-600 border-green-200",
    shipped: "bg-blue-50 text-blue-600 border-blue-200",
    processing: "bg-yellow-50 text-yellow-600 border-yellow-200",
    pending: "bg-orange-50 text-orange-600 border-orange-200",
    cancelled: "bg-red-50 text-red-600 border-red-200",
  };

  const statusNames = {
    delivered: "تم التوصيل",
    shipped: "قيد التوصيل",
    processing: "قيد المعالجة",
    pending: "قيد الانتظار",
    cancelled: "ملغي",
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-gray-800">تفاصيل الطلب</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <FaTimes size={24} />
            </button>
          </div>

          <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-4 mb-4">
            <p className="text-center text-gray-600">
              رقم الطلب:{" "}
              <span className="font-bold text-[#f78b9b]">
                {order.documentId || order.id}
              </span>
            </p>
            <p className="text-center text-sm text-gray-500 mt-1">
              {new Date(order.orderDate || order.createdAt).toLocaleDateString(
                "ar-EG",
              )}
            </p>
          </div>

          {/* المنتجات */}
          <div className="space-y-4 mb-4">
            <h4 className="font-medium text-gray-800">المنتجات:</h4>
            {order.items?.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <span className="text-3xl">🛍️</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-base">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      الكمية: {item.quantity}
                    </p>
                    {item.type === "custom-box" && (
                      <span className="inline-block mt-1 text-xs bg-pink-100 text-[#f78b9b] px-2 py-0.5 rounded-full">
                        🎁 بوكس مخصص
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-[#f78b9b] text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* عرض تفاصيل البوكس المخصص إذا كان موجوداً */}
                {item.type === "custom-box" && order.custom_box && (
                  <div className="mt-2 mr-16 bg-pink-50/50 rounded-lg p-3">
                    <p className="text-sm font-medium text-[#f78b9b] mb-2 flex items-center gap-1">
                      <span>🎁</span> مكونات البوكس المخصص:
                    </p>
                    <div className="space-y-1 text-sm">
                      {order.custom_box.items?.map((boxItem, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{boxItem.name}</span>
                          <span className="text-gray-600">
                            × {boxItem.quantity}
                          </span>
                        </div>
                      ))}
                      {order.custom_box.message && (
                        <p className="mt-2 text-gray-600 border-t border-pink-100 pt-2 text-sm">
                          💬 رسالة: {order.custom_box.message}
                        </p>
                      )}
                      {order.custom_box.occasion && (
                        <p className="text-gray-600 text-sm">
                          🎂 المناسبة: {order.custom_box.occasion}
                        </p>
                      )}
                      {order.custom_box.ribbonColor && (
                        <p className="text-gray-600 text-sm">
                          🎀 لون الشريط: {order.custom_box.ribbonColor}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ملخص الأسعار */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2 mb-4">
            <div className="flex items-center justify-between text-base">
              <span className="text-gray-500">مجموع المنتجات:</span>
              <span className="font-medium">
                $
                {order.items
                  ?.reduce((sum, item) => sum + item.price * item.quantity, 0)
                  .toFixed(2) || 0}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-800 text-base">
                  الإجمالي النهائي:
                </span>
                <span className="text-xl font-bold text-[#f78b9b]">
                  ${order.total?.toFixed(2) || 0}
                </span>
              </div>
            </div>
          </div>

          {/* بيانات الشحن */}
          <div className="bg-blue-50 rounded-xl p-4 mb-4">
            <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
              <FaTruck className="text-blue-500" />
              بيانات الشحن
            </h4>
            <p className="text-sm text-gray-600">
              {order.shippingAddress?.fullName || "غير محدد"}
            </p>
            <p className="text-sm text-gray-600">
              {order.shippingAddress?.phone || "غير محدد"}
            </p>
            <p className="text-sm text-gray-600">
              {order.shippingAddress?.address || "غير محدد"}
            </p>
            <p className="text-sm text-gray-600">
              {order.shippingAddress?.city || "غير محدد"}
            </p>
            {order.shippingAddress?.notes && (
              <p className="text-sm text-gray-500 mt-2">
                ملاحظات: {order.shippingAddress.notes}
              </p>
            )}
          </div>

          {/* حالة الطلب */}
          <div className="flex items-center justify-between">
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium border ${statusColors[order.orderStatus] || "bg-gray-50 text-gray-600 border-gray-200"}`}
            >
              {statusNames[order.orderStatus] ||
                order.orderStatus ||
                "قيد الانتظار"}
            </span>
            <span className="text-sm text-gray-500">الدفع: عند الاستلام</span>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              إغلاق
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// مكون بطاقة الطلب
const OrderCard = ({ order, onViewDetails }) => {
  const statusColors = {
    delivered: "bg-green-50 text-green-600 border-green-200",
    shipped: "bg-blue-50 text-blue-600 border-blue-200",
    processing: "bg-yellow-50 text-yellow-600 border-yellow-200",
    pending: "bg-orange-50 text-orange-600 border-orange-200",
    cancelled: "bg-red-50 text-red-600 border-red-200",
  };

  const statusNames = {
    delivered: "تم التوصيل",
    shipped: "قيد التوصيل",
    processing: "قيد المعالجة",
    pending: "قيد الانتظار",
    cancelled: "ملغي",
  };

  const handleClick = () => {
    onViewDetails(order.documentId || order.id);
  };

  // التحقق من وجود بوكس مخصص
  const hasCustomBox =
    order.custom_box || order.items?.some((item) => item.type === "custom-box");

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
            <p className="font-bold text-gray-800">
              {order.documentId || order.id}
            </p>
            {hasCustomBox && (
              <span className="inline-block mt-1 text-xs bg-pink-50 text-[#f78b9b] px-2 py-0.5 rounded-full">
                🎁 يحتوي على بوكس مخصص
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">التاريخ</p>
            <p className="text-sm text-gray-600">
              {new Date(order.orderDate || order.createdAt).toLocaleDateString(
                "ar-EG",
              )}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">عدد المنتجات</p>
            <p className="text-sm text-gray-600">{order.items?.length || 0}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">الإجمالي</p>
            <p className="font-bold text-[#f78b9b]">
              ${order.total?.toFixed(2) || 0}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-medium border ${statusColors[order.orderStatus] || "bg-gray-50 text-gray-600 border-gray-200"}`}
          >
            {statusNames[order.orderStatus] ||
              order.orderStatus ||
              "قيد الانتظار"}
          </span>
          <button
            onClick={handleClick}
            className="text-sm text-[#f78b9b] hover:text-[#ff9eb0] flex items-center gap-1 font-medium"
          >
            التفاصيل
            <FaArrowRight className="rotate-180" size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const AccountPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, updateUser: updateUserContext } = useAuth();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState({
    profile: false,
    orders: false,
  });

  // بيانات المستخدم
  const [userData, setUserData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  // الطلبات
  const [orders, setOrders] = useState([]);

  // حالة النافذة المنبثقة
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [loadingOrder, setLoadingOrder] = useState(false);

  // قراءة التبويب من الرابط
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [location]);

  // تحميل الطلبات
  useEffect(() => {
    if (activeTab === "orders") {
      loadOrders();
    }
  }, [activeTab]);

  // دالة تحميل الطلبات
  const loadOrders = async () => {
    setLoading((prev) => ({ ...prev, orders: true }));

    // للتأكد من المستخدم الحالي
    const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    console.log("👤 المستخدم الحالي في AccountPage (الطلبات):", currentUser);
    console.log("🆔 معرف المستخدم:", currentUser.id);

    const result = await getMyOrders();

    if (result.success) {
      console.log("📦 الطلبات بعد الفلترة:", result.data);
      console.log("🔢 عدد الطلبات:", result.data.length);
      setOrders(result.data);

      if (result.data.length === 0) {
        console.log("ℹ️ لا توجد طلبات لهذا المستخدم");
      }
    } else {
      toast.error(result.error || "فشل تحميل الطلبات");
    }
    setLoading((prev) => ({ ...prev, orders: false }));
  };

  const handleViewOrderDetails = async (orderId) => {
    setLoadingOrder(true);

    try {
      const result = await getOrder(orderId);
      if (result.success && result.data) {
        setOrderDetails(result.data);
        setShowOrderModal(true);
      } else {
        toast.error("عذراً، لم نتمكن من العثور على تفاصيل هذا الطلب");
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء تحميل تفاصيل الطلب");
    } finally {
      setLoadingOrder(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => navigate("/"), 1500);
  };

  const handleSaveProfile = async () => {
    if (!user?.id) return;

    setLoading((prev) => ({ ...prev, profile: true }));
    const result = await updateUser(user.id, userData);

    if (result.success) {
      updateUserContext(result.user);
      setIsEditing(false);
      toast.success("تم تحديث الملف الشخصي بنجاح");
    } else {
      toast.error(result.error || "فشل تحديث البيانات");
    }

    setLoading((prev) => ({ ...prev, profile: false }));
  };

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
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
              حسابي{" "}
              <span className="font-bold bg-gradient-to-l from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent  text-4xl">
                الشخصي
              </span>
            </h1>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 sm:grid-cols-1 gap-3 max-w-xs mx-auto mt-6"
            >
              <StatCard
                value={orders.length}
                label="الطلبات"
                icon={FaShoppingBag}
                loading={loading.orders}
              />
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
                      {userData.username?.charAt(0) || "U"}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {userData.username || "مستخدم"}
                  </h3>
                  <p className="text-sm text-gray-400 flex items-center justify-center gap-1 mt-1">
                    <FaRegEnvelope size={12} />
                    {userData.email}
                  </p>
                </div>

                {/* قائمة التنقل */}
                <nav className="space-y-2">
                  {[
                    { id: "profile", icon: FaUser, label: "الملف الشخصي" },
                    {
                      id: "orders",
                      icon: FaShoppingBag,
                      label: "طلباتي",
                      count: orders.length,
                    },
                  ].map((item) => (
                    <motion.button
                      key={item.id}
                      whileHover={{ x: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setActiveTab(item.id);
                        navigate(`/account?tab=${item.id}`);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-right ${
                        activeTab === item.id
                          ? "bg-gradient-to-l from-[#f78b9b] to-[#FFDAB9] text-white shadow-md"
                          : "text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b]"
                      }`}
                    >
                      <item.icon size={16} />
                      <span className="flex-1 text-right">{item.label}</span>
                      {item.count > 0 && (
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            activeTab === item.id
                              ? "bg-white/20 text-white"
                              : "bg-[#f78b9b]/10 text-[#f78b9b]"
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </motion.button>
                  ))}

                  <hr className="my-4 border-gray-100" />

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
                {activeTab === "profile" && (
                  <motion.div
                    key="profile"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-bold text-gray-800">
                        الملف الشخصي
                      </h2>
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
                          disabled={loading.profile}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-xl hover:shadow-lg transition-all font-medium disabled:opacity-50"
                        >
                          {loading.profile ? (
                            <>
                              <FaSpinner className="animate-spin" size={14} />
                              <span>جاري الحفظ...</span>
                            </>
                          ) : (
                            <>
                              <FaCheck size={14} />
                              <span>حفظ</span>
                            </>
                          )}
                        </motion.button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <ProfileField
                        label="اسم المستخدم"
                        value={userData.username}
                        icon={FaUser}
                        isEditing={isEditing}
                        onChange={handleChange}
                        name="username"
                      />
                      <ProfileField
                        label="البريد الإلكتروني"
                        value={userData.email}
                        icon={FaEnvelope}
                        isEditing={false}
                        name="email"
                      />
                      <ProfileField
                        label="رقم الجوال"
                        value={userData.phone}
                        icon={FaMapMarker}
                        isEditing={isEditing}
                        onChange={handleChange}
                        name="phone"
                      />
                      <ProfileField
                        label="العنوان"
                        value={userData.address}
                        icon={FaHome}
                        isEditing={isEditing}
                        onChange={handleChange}
                        name="address"
                      />
                    </div>
                  </motion.div>
                )}

                {/* الطلبات */}
                {activeTab === "orders" && (
                  <motion.div
                    key="orders"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8"
                  >
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                      طلباتي
                    </h2>

                    {loading.orders ? (
                      <div className="text-center py-12">
                        <FaSpinner className="animate-spin text-4xl text-[#f78b9b] mx-auto mb-4" />
                        <p className="text-gray-500">جاري تحميل الطلبات...</p>
                      </div>
                    ) : orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <OrderCard
                            key={order.id}
                            order={order}
                            onViewDetails={handleViewOrderDetails}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FaBox className="mx-auto text-gray-300 text-5xl mb-4" />
                        <p className="text-gray-500 mb-4">
                          لا توجد طلبات سابقة
                        </p>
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
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* النافذة المنبثقة لتفاصيل الطلب */}
      <AnimatePresence>
        {showOrderModal && orderDetails && (
          <OrderDetailsModal
            order={orderDetails}
            onClose={() => setShowOrderModal(false)}
          />
        )}
      </AnimatePresence>

      {loadingOrder && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6">
            <FaSpinner className="animate-spin text-4xl text-[#f78b9b] mx-auto" />
            <p className="mt-2 text-gray-600">جاري تحميل التفاصيل...</p>
          </div>
        </div>
      )}
    </>
  );
};

export default AccountPage;