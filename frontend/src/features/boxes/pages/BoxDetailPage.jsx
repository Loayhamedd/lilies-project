import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaHeart,
  FaRegHeart,
  FaShare,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaCheck,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaClock,
  FaLeaf,
  FaGem,
  FaAward,
} from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LilyIcon from "../../../core/components/ui/LilyIcon";
import { useCart } from "../../../core/context/CartContext";
import { useAuth } from "../../../core/context/AuthContext";
import { useBoxes } from "../../../core/context/BoxContext";

const BoxDetailPage = () => {
  const { boxId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const { getBoxById } = useBoxes();

  const [box, setBox] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const loadBox = async () => {
      setLoading(true);
      const foundBox = await getBoxById(boxId);

      if (foundBox) {
        setBox(foundBox);
      } else {
        toast.error("البوكس غير موجود");
        setTimeout(() => navigate("/boxes"), 1500);
      }
      setLoading(false);
    };

    loadBox();
    window.scrollTo(0, 0);
  }, [boxId, getBoxById, navigate]);

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      toast.warning("يجب تسجيل الدخول أولاً لإضافة البوكسات إلى السلة");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    addToCart({
      id: box.id,
      name: box.title,
      price: box.price,
      image: box.image,
      brand: box.brand || "LILIES",
      quantity: quantity,
    });
    setAddedToCart(true);
    toast.success("تمت إضافة البوكس إلى السلة", {
      icon: "🎁",
    });
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!isLoggedIn) {
      toast.warning("يجب تسجيل الدخول أولاً");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }
    handleAddToCart();
    setTimeout(() => navigate("/checkout"), 1000);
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
      stars.push(
        <FaStar key={`full-${i}`} className="text-yellow-400 text-sm" />,
      );
    }

    if (hasHalf) {
      stars.push(
        <FaStarHalfAlt key="half" className="text-yellow-400 text-sm" />,
      );
    }

    const remaining = 5 - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push(
        <FaRegStar key={`empty-${i}`} className="text-yellow-400 text-sm" />,
      );
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">جاري تحميل تجربتك الفاخرة...</p>
        </div>
      </div>
    );
  }

  if (!box) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-4">📦❌</div>
          <h2 className="text-3xl font-light text-gray-800 mb-2">
            البوكس غير موجود
          </h2>
          <p className="text-gray-500 mb-8">
            عذراً، لم نتمكن من العثور على البوكس المطلوب
          </p>
          <Link
            to="/boxes"
            className="inline-block px-8 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg transition-all"
          >
            العودة إلى البوكسات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* شريط التنقل */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/boxes"
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-all"
          >
            <FaArrowLeft size={14} />
            <span className="text-sm font-medium text-gray-600">
              العودة إلى البوكسات
            </span>
          </Link>
        </div>

        {/* بطاقة البوكس */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* قسم الصور */}
            <div className="lg:w-[500px] p-6 bg-gradient-to-br from-gray-50 to-white">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={box.image || "https://via.placeholder.com/500"}
                    alt={box.title}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/500";
                    }}
                  />

                  {/* أيقونة البوكس */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center text-4xl border-4 border-white">
                    {box.icon || "🎁"}
                  </div>

                  {discountPercentage > 0 && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      وفر {discountPercentage}%
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* تفاصيل البوكس */}
            <div className="flex-1 p-8">
              <div className="mb-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
                  {box.title}
                </h1>
                <p className="text-[#f78b9b] text-xl">{box.subtitle}</p>
              </div>

              {/* التقييم */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {renderStars(box.rating)}
                </div>
                <span className="text-sm text-gray-500">
                  ({box.reviews || 0} تقييم)
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    box.inStock
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {box.inStock ? "متوفر" : "غير متوفر"}
                </span>
                {box.featured && (
                  <span className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    <FaAward />
                    مميز
                  </span>
                )}
              </div>

              {/* السعر */}
              <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    {box.originalPrice && (
                      <span className="text-gray-400 text-lg line-through block">
                        ${box.originalPrice}
                      </span>
                    )}
                    <span className="text-5xl font-bold text-[#f78b9b]">
                      ${box.price}
                    </span>
                  </div>

                  {totalSavings > 0 && (
                    <div className="text-right">
                      <span className="text-sm text-gray-400">توفيرك</span>
                      <p className="text-2xl font-bold text-green-600">
                        ${totalSavings}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* القصة */}
              <div className="mb-6">
                <p className="text-gray-600 text-lg leading-relaxed italic">
                  "{box.story || "قصة جميلة تنتظرك..."}"
                </p>
              </div>

              {/* الفوائد */}
              {box.benefits && box.benefits.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    الفوائد:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {box.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-1 text-xs bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 text-[#f78b9b] px-3 py-1.5 rounded-full"
                      >
                        <FaCheck size={10} />
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* الكمية والإجراءات */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">الكمية:</span>
                  <div className="flex items-center border-2 border-gray-200 rounded-full overflow-hidden w-32">
                    <button
                      onClick={decreaseQuantity}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="flex-1 text-center text-gray-800 font-semibold">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!box.inStock}
                    className={`flex-1 h-12 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                      !isLoggedIn
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : box.inStock
                          ? addedToCart
                            ? "bg-green-500 text-white"
                            : "bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white hover:shadow-lg"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {!isLoggedIn ? (
                      "سجل دخول أولاً"
                    ) : addedToCart ? (
                      <>✓ تمت الإضافة</>
                    ) : (
                      <>
                        <FaShoppingCart size={16} />
                        <span>أضف للسلة</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={!box.inStock}
                    className={`flex-1 h-12 rounded-xl font-medium transition-all ${
                      !isLoggedIn
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : box.inStock
                          ? "bg-gray-900 text-white hover:bg-gray-800"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {!isLoggedIn ? "سجل دخول أولاً" : "شراء الآن"}
                  </button>
                </div>
              </div>

              {/* مزايا الشحن */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <FaTruck className="text-[#f78b9b]" size={18} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      شحن سريع
                    </p>
                    <p className="text-[10px] text-gray-400">2-3 أيام عمل</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <FaShieldAlt className="text-[#f78b9b]" size={18} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      ضمان الجودة
                    </p>
                    <p className="text-[10px] text-gray-400">منتجات أصلية</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <FaClock className="text-[#f78b9b]" size={18} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      دعم 24/7
                    </p>
                    <p className="text-[10px] text-gray-400">خدمة عملاء</p>
                  </div>
                </div>
              </div>

              {/* الماركة و SKU */}
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-500">الماركة:</span>
                <span className="font-medium text-gray-800">
                  {box.brand || "LILIES"}
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-500">SKU:</span>
                <span className="font-medium text-gray-800">
                  {box.sku || `BOX-${box.id}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* التبويبات */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
          <div className="p-6">
            {/* أزرار التبويبات */}
            <div className="flex flex-wrap gap-2 bg-gray-50 p-1 rounded-xl mb-6">
              {[
                { id: "details", label: "التفاصيل", icon: "📖" },
                { id: "items", label: "المحتويات", icon: "🎁" },
                { id: "ingredients", label: "المكونات", icon: "🌿" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 px-2 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
                    activeTab === tab.id
                      ? "bg-white text-[#f78b9b] shadow-md"
                      : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* محتوى التبويبات */}
            <div className="min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* تبويب التفاصيل */}
                  {activeTab === "details" && (
                    <div>
                      <p className="text-gray-600 leading-relaxed text-lg">
                        {box.storyFull || box.story || "قصة جميلة تنتظرك..."}
                      </p>

                      {/* معلومات إضافية */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                          <div className="text-2xl mb-2">⏱️</div>
                          <p className="text-xs text-gray-500">
                            الوقت المستغرق
                          </p>
                          <p className="text-sm font-medium text-gray-800">
                            {box.timeNeeded || "٢٠ دقيقة"}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                          <div className="text-2xl mb-2">🎉</div>
                          <p className="text-xs text-gray-500">المناسبات</p>
                          <p className="text-sm font-medium text-gray-800">
                            {(box.occasions || ["هدية", "عناية"]).join(" • ")}
                          </p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                          <div className="text-2xl mb-2">📦</div>
                          <p className="text-xs text-gray-500">عدد القطع</p>
                          <p className="text-sm font-medium text-gray-800">
                            {(box.items || []).length || 3} قطع
                          </p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                          <div className="text-2xl mb-2">💝</div>
                          <p className="text-xs text-gray-500">مناسب لـ</p>
                          <p className="text-sm font-medium text-gray-800">
                            جميع المناسبات
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* تبويب المحتويات */}
                  {activeTab === "items" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(box.items && box.items.length > 0
                        ? box.items
                        : [
                            { name: "منتج تجميل 1", quantity: 1, price: 49 },
                            { name: "منتج تجميل 2", quantity: 1, price: 59 },
                            { name: "منتج تجميل 3", quantity: 1, price: 69 },
                          ]
                      ).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex gap-3 p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100"
                        >
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-2xl">
                            {box.icon || "🎁"}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-800">
                              {item.name}
                            </h4>
                            <p className="text-xs text-gray-400 mb-2">
                              {item.description || "منتج عالي الجودة"}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 shadow-sm">
                                الكمية: {item.quantity}
                              </span>
                              <span className="text-sm font-semibold text-[#f78b9b]">
                                ${item.price}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* تبويب المكونات */}
                  {activeTab === "ingredients" && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {(
                        box.ingredients || [
                          "مكون طبيعي 1",
                          "مكون طبيعي 2",
                          "مكون طبيعي 3",
                          "مكون طبيعي 4",
                        ]
                      ).map((ingredient, idx) => (
                        <div
                          key={idx}
                          className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100"
                        >
                          <div className="w-12 h-12 bg-[#f78b9b]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                            <FaLeaf className="text-[#f78b9b]" size={18} />
                          </div>
                          <p className="text-sm font-medium text-gray-800">
                            {ingredient}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoxDetailPage;
