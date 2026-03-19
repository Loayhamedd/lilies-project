import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaMinus,
  FaPlus,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaCheck,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaClock,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { useProducts } from "../../../core/context/ProductContext";
import { useCart } from "../../../core/context/CartContext";
import { useAuth } from "../../../core/context/AuthContext";
import {
  getProductReviews,
  createReview,
  likeReview,
} from "../../../core/api/reviews";
import LilyIcon from "../../../core/components/ui/LilyIcon";
import * as reviewApi from "../../../core/api/reviews";
const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { isLoggedIn, user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const foundProduct = await getProductById(productId);

        if (foundProduct) {
          setProduct(foundProduct);
          await loadReviews(foundProduct.id);
        } else {
          toast.error("المنتج غير موجود");
          setTimeout(() => navigate("/products"), 1500);
        }
      } catch (error) {
        console.error("Error loading product:", error);
        toast.error("حدث خطأ في تحميل المنتج");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
    window.scrollTo(0, 0);
  }, [productId, getProductById, navigate]);

const loadReviews = async (id) => {
  setReviewsLoading(true);
  try {
    const result = await getProductReviews(id);
    if (result.success) {
      setReviews(result.data || []);
    } else {
      console.error("Failed to load reviews:", result.error);
    }
  } catch (error) {
    console.error("Error loading reviews:", error);
  } finally {
    setReviewsLoading(false);
  }
};

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      toast.warning("يجب تسجيل الدخول أولاً لإضافة المنتجات إلى السلة");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    if (!product?.inStock) {
      toast.error("المنتج غير متوفر");
      return;
    }

    addToCart(product, quantity);
    setAddedToCart(true);
    toast.success("تمت إضافة المنتج إلى السلة");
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

const handleAddReview = async () => {
  if (!isLoggedIn) {
    toast.warning("يجب تسجيل الدخول لإضافة تقييم");
    return;
  }

  if (!newReview.comment.trim()) {
    toast.warning("الرجاء كتابة تعليق");
    return;
  }

  try {
    // إرسال التقييم بدون أي user
    const result = await reviewApi.createReview({
      rating: newReview.rating,
      comment: newReview.comment,
      product: product.id
      // ❌ لا نرسل user
    });

    if (result.success) {
      toast.success("تم إضافة تقييمك بنجاح");
      setShowReviewForm(false);
      setNewReview({ rating: 5, comment: "" });
      await loadReviews(product.id);
    } else {
      toast.error(result.error || "فشل إضافة التقييم");
    }
  } catch (error) {
    console.error("Error adding review:", error);
    toast.error("حدث خطأ أثناء إضافة التقييم");
  }
};

  const handleLikeReview = async (reviewId) => {
    if (!isLoggedIn) {
      toast.warning("يجب تسجيل الدخول للإعجاب");
      return;
    }

    try {
      const result = await likeReview(reviewId);
      if (result.success) {
        await loadReviews(product.id);
      } else {
        toast.error(result.error || "فشل الإعجاب");
      }
    } catch (error) {
      console.error("Error liking review:", error);
      toast.error("حدث خطأ");
    }
  };

  const discountPercentage = product?.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const renderStars = (rating, interactive = false, onChange = null) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalf = (rating || 0) % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (interactive) {
        stars.push(
          <button
            key={i}
            onClick={() => onChange && onChange(i)}
            className={`text-2xl ${i <= rating ? "text-yellow-400" : "text-gray-300"} hover:scale-110 transition-transform`}
          >
            ★
          </button>,
        );
      } else {
        if (i <= fullStars) {
          stars.push(<FaStar key={i} className="text-yellow-400 text-sm" />);
        } else if (i === fullStars + 1 && hasHalf) {
          stars.push(
            <FaStarHalfAlt key={i} className="text-yellow-400 text-sm" />,
          );
        } else {
          stars.push(<FaRegStar key={i} className="text-yellow-400 text-sm" />);
        }
      }
    }
    return stars;
  };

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
          <h2 className="text-xl font-medium text-gray-800 mb-2">
            المنتج غير موجود
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            عذراً، لم نتمكن من العثور على المنتج المطلوب
          </p>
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
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* شريط التنقل */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/products"
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-all"
          >
            <span>←</span>
            <span className="text-sm font-medium text-gray-600">
              العودة إلى المنتجات
            </span>
          </Link>
        </div>

        {/* بطاقة المنتج */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* قسم الصور */}
            <div className="lg:w-[500px] p-6 bg-gradient-to-br from-gray-50 to-white">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={product.image || "https://via.placeholder.com/500"}
                    alt={product.name || "منتج"}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/500";
                    }}
                  />

                  {discountPercentage > 0 && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      وفر {discountPercentage}%
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* تفاصيل المنتج */}
            <div className="flex-1 p-8">
              <div className="mb-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
                  {product.name || "بدون اسم"}
                </h1>
                <p className="text-[#f78b9b] text-xl">
                  {product.brand || "بدون ماركة"}
                </p>
              </div>

              {/* التقييم */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating || 0)}
                </div>
                <span className="text-sm text-gray-500">
                  ({reviews.length || 0} تقييم)
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    product.inStock
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.inStock ? "متوفر" : "غير متوفر"}
                </span>
              </div>

              {/* السعر */}
              <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    {product.oldPrice && (
                      <span className="text-gray-400 text-lg line-through block">
                        ${product.oldPrice}
                      </span>
                    )}
                    <span className="text-5xl font-bold text-[#f78b9b]">
                      ${product.price || 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* الوصف المختصر */}
              <p className="text-gray-600 leading-relaxed mb-6 text-base text-lg">
                {product.description || "لا يوجد وصف متاح"}
              </p>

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
                    disabled={!product.inStock}
                    className={`flex-1 h-12 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                      !isLoggedIn
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : product.inStock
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
                    disabled={!product.inStock}
                    className={`flex-1 h-12 rounded-xl font-medium transition-all ${
                      !isLoggedIn
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : product.inStock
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
                  <FaTruck className="text-[#f78b9b]" size={22} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      شحن سريع
                    </p>
                    <p className="text-[10px] text-gray-400">2-3 أيام عمل</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <FaShieldAlt className="text-[#f78b9b]" size={22} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      ضمان الجودة
                    </p>
                    <p className="text-[10px] text-gray-400">منتجات أصلية</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <FaClock className="text-[#f78b9b]" size={22} />
                  <div>
                    <p className="text-lg font-medium text-gray-800">
                      دعم 24/7
                    </p>
                    <p className="text-[10px] text-gray-400">خدمة عملاء</p>
                  </div>
                </div>
              </div>

              {/* SKU */}
              <div className="text-sm text-gray-400">
                SKU: {product.sku || `PRD-${product.id || "000"}`}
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
                { id: "description", label: "الوصف", icon: "📝" },
                { id: "details", label: "التفاصيل", icon: "🔍" },
                { id: "reviews", label: "التقييمات", icon: "⭐" },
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
              {activeTab === "description" && (
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed">
                    {product.description || "لا يوجد وصف متاح لهذا المنتج"}
                  </p>
                </div>
              )}

              {activeTab === "details" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-500">الماركة</span>
                    <p className="font-medium text-gray-800">
                      {product.brand || "غير محدد"}
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-500">الفئة</span>
                    <p className="font-medium text-gray-800">
                      {product.category || "غير محدد"}
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-500">المخزون</span>
                    <p className="font-medium text-gray-800">
                      {product.quantity || 0} قطعة
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-500">الوسوم</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {(product.tags || []).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-200 px-2 py-1 rounded-full"
                        >
                          {String(tag)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-800">
                      تقييمات العملاء
                    </h3>
                    {isLoggedIn && (
                      <button
                        onClick={() => setShowReviewForm(!showReviewForm)}
                        className="px-4 py-2 bg-[#f78b9b] text-white rounded-lg text-sm hover:bg-[#ff9eb0] transition-colors"
                      >
                        {showReviewForm ? "إلغاء" : "إضافة تقييم"}
                      </button>
                    )}
                  </div>

                  {/* نموذج إضافة تقييم */}
                  <AnimatePresence>
                    {showReviewForm && (
                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-gray-50 rounded-xl p-4 mb-4"
                      >
                        <h4 className="font-medium text-gray-800 mb-3">
                          أضف تقييمك
                        </h4>
                        <div className="flex items-center gap-2 mb-3">
                          {renderStars(newReview.rating, true, (rating) =>
                            setNewReview({ ...newReview, rating }),
                          )}
                        </div>
                        <textarea
                          value={newReview.comment}
                          onChange={(e) =>
                            setNewReview({
                              ...newReview,
                              comment: e.target.value,
                            })
                          }
                          placeholder="اكتب رأيك في المنتج..."
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#f78b9b] mb-3"
                          rows="3"
                        />
                        <button
                          onClick={handleAddReview}
                          className="px-4 py-2 bg-[#f78b9b] text-white rounded-lg text-sm hover:bg-[#ff9eb0] transition-colors"
                        >
                          نشر التقييم
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* قائمة التقييمات */}
                  {reviewsLoading ? (
                    <div className="text-center py-8">
                      <div className="w-8 h-8 border-2 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto"></div>
                    </div>
                  ) : reviews.length > 0 ? (
                    <div className="space-y-4">
{reviews.map((review) => {
  // بيانات آمنة للعرض - بدون الاعتماد على populate
  const username = "مستخدم"; // اسم افتراضي مؤقت
  const date = review.createdAt ? new Date(review.createdAt).toLocaleDateString("ar-EG") : "";
  const comment = review.comment || "";
  const likes = Number(review.likes) || 0;
  const rating = Number(review.rating) || 0;

  return (
    <div key={review.id} className="border-b border-gray-100 pb-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-full flex items-center justify-center text-white font-bold">
          {username.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium text-gray-800">{username}</span>
            <span className="text-xs text-gray-400">{date}</span>
          </div>
          <div className="flex items-center gap-1 mb-2">
            {renderStars(rating)}
          </div>
          <p className="text-sm text-gray-600 mb-2">{comment}</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleLikeReview(review.id)}
              className="text-xs text-gray-400 hover:text-[#f78b9b] transition-colors flex items-center gap-1"
            >
              ♥ {likes}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
})}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-8">
                      لا توجد تقييمات بعد
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;