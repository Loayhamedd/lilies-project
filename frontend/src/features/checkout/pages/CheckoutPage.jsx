import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowLeft, FaCreditCard, FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useCart } from '../../../core/context/CartContext';

const CheckoutPage = () => {
  const { 
    cartItems, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity,
    subtotal,
    totalDiscount,
    clearCart
  } = useCart();

  // ✅ إضافة حالة الكوبونات
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponDiscount, setCouponDiscount] = useState(0);

  // ✅ قائمة الكوبونات المتاحة
  const coupons = {
    'WELCOME20': { type: 'percentage', value: 20, minOrder: 0 },
    'SUMMER50': { type: 'fixed', value: 50, minOrder: 200 },
    'FIRST10': { type: 'percentage', value: 10, minOrder: 0 },
    'LILIES15': { type: 'percentage', value: 15, minOrder: 150 },
    'SAVE25': { type: 'percentage', value: 25, minOrder: 300 },
  };

  // ✅ دالة تطبيق الكوبون
  const applyCoupon = () => {
    if (!couponCode.trim()) {
      toast.warning('الرجاء إدخال كود الخصم');
      return;
    }

    const coupon = coupons[couponCode.toUpperCase()];
    
    if (coupon) {
      if (coupon.minOrder > subtotal) {
        toast.warning(`هذا الكوبون يتطلب طلب بقيمة $${coupon.minOrder} على الأقل`);
        return;
      }

      let discount = 0;
      if (coupon.type === 'percentage') {
        discount = (subtotal * coupon.value) / 100;
      } else {
        discount = coupon.value;
      }

      setAppliedCoupon(coupon);
      setCouponDiscount(discount);
      toast.success('تم تطبيق الكوبون بنجاح');
    } else {
      toast.error('كود الخصم غير صالح');
    }
  };

  // ✅ دالة إزالة الكوبون
  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    setCouponCode('');
    toast.info('تم إزالة الكوبون');
  };

  // حساب الشحن (مجاني إذا كان المجموع أكبر من $200)
  const shipping = subtotal > 200 ? 0 : 15;
  
  // المجموع الكلي مع الخصم
  const total = subtotal + shipping;
  const finalTotal = total - couponDiscount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-block relative mb-4">
            <LilyIcon className="w-14 h-14 text-[#f78b9b]/20 absolute -top-5 -right-5 animate-pulse" />
            <div className="relative z-10">
              <span className="text-5xl filter drop-shadow-lg">🛒</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-2">
            سلة <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">التسوق</span>
          </h1>
          
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            {cartItems.length} {cartItems.length === 1 ? 'منتج' : 'منتجات'} في سلتك
          </p>
          
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        {cartItems.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* الجدول الرئيسي للعربة */}
            <div className="w-full lg:flex-1">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gradient-to-r from-[#f78b9b]/5 to-[#FFDAB9]/5">
                        <th className="text-right px-4 py-4 text-gray-600 text-sm font-medium">المنتج</th>
                        <th className="text-center px-4 py-4 text-gray-600 text-sm font-medium">السعر</th>
                        <th className="text-center px-4 py-4 text-gray-600 text-sm font-medium">الكمية</th>
                        <th className="text-center px-4 py-4 text-gray-600 text-sm font-medium">المجموع</th>
                        <th className="text-center px-4 py-4 w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item, index) => (
                        <tr key={item.id} className={`border-b border-gray-50 hover:bg-[#f78b9b]/5 transition-colors ${index === cartItems.length - 1 ? 'border-b-0' : ''}`}>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-4">
                              <div className="relative">
                                <img
                                  src={item.image || item.mainImage}
                                  alt={item.name}
                                  className="w-16 h-16 object-cover rounded-xl border border-gray-200"
                                />
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#f78b9b] rounded-full flex items-center justify-center text-white text-xs font-bold">
                                  {item.quantity}
                                </div>
                              </div>
                              <div>
                                <h3 className="text-sm font-medium text-gray-800 mb-1">{item.name}</h3>
                                <p className="text-xs text-gray-400">{item.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <div>
                              <span className="text-sm font-bold text-gray-800">${item.price}</span>
                              {item.oldPrice && (
                                <span className="text-xs text-gray-400 line-through block">${item.oldPrice}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center justify-center border border-gray-200 rounded-full w-24 mx-auto bg-white">
                              <button
                                onClick={() => decreaseQuantity(item.id)}
                                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-[#f78b9b] transition-colors"
                              >
                                <FaMinus size={10} />
                              </button>
                              <span className="w-8 text-center text-sm font-medium text-gray-700">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => increaseQuantity(item.id)}
                                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-[#f78b9b] transition-colors"
                              >
                                <FaPlus size={10} />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-sm font-bold text-[#f78b9b]">
                              ${item.price * item.quantity}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                            >
                              <FaTrash size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50/50 border-t border-gray-100">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm text-gray-600 hover:text-[#f78b9b] hover:shadow-md transition-all"
                  >
                    <FaArrowLeft size={12} />
                    <span>متابعة التسوق</span>
                  </Link>
                  
                  <button
                    onClick={clearCart}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-full transition-all"
                  >
                    <FaTrash size={12} />
                    <span>تفريغ العربة</span>
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center border border-gray-100">
                  <FaTruck className="text-[#f78b9b] text-lg mx-auto mb-1" />
                  <p className="text-[10px] text-gray-500">شحن سريع</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center border border-gray-100">
                  <FaShieldAlt className="text-[#f78b9b] text-lg mx-auto mb-1" />
                  <p className="text-[10px] text-gray-500">دفع آمن</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center border border-gray-100">
                  <FaUndo className="text-[#f78b9b] text-lg mx-auto mb-1" />
                  <p className="text-[10px] text-gray-500">إرجاع مجاني</p>
                </div>
              </div>
            </div>

            {/* قسم ملخص الطلب والكوبونات */}
            <div className="w-full lg:w-96">
              
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 mb-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">كود خصم</h3>
                
                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="أدخل كود الخصم"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
                    >
                      تطبيق
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-50 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-green-700">
                        كوبون {couponCode.toUpperCase()} 
                        {appliedCoupon.type === 'percentage' ? ` - خصم ${appliedCoupon.value}%` : ` - خصم $${appliedCoupon.value}`}
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                )}
                
                <p className="text-xs text-gray-400 mt-2">
                  جرب: WELCOME20, FIRST10, SUMMER50, LILIES15, SAVE25
                </p>
              </div>

              {/* ملخص الطلب */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <FaShoppingBag className="text-[#f78b9b] text-lg" />
                  <h2 className="text-lg font-medium text-gray-800">ملخص الطلب</h2>
                </div>
                
                {/* تفاصيل الأسعار */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">المجموع الفرعي:</span>
                    <span className="font-medium text-gray-800">${subtotal}</span>
                  </div>
                  
                  {totalDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">الخصم:</span>
                      <span className="font-medium text-green-600">-${totalDiscount}</span>
                    </div>
                  )}
                  
                  {/* ✅ عرض خصم الكوبون */}
                  {couponDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">خصم الكوبون:</span>
                      <span className="font-medium text-green-600">-${couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">الشحن:</span>
                    {shipping === 0 ? (
                      <span className="font-medium text-green-600">مجاني</span>
                    ) : (
                      <span className="font-medium text-gray-800">${shipping}</span>
                    )}
                  </div>

                  <div className="border-t border-gray-100 pt-3"></div>

                  <div className="flex items-center justify-between">
                    <span className="text-base font-medium text-gray-800">الإجمالي:</span>
                    <span className="text-2xl font-bold text-[#f78b9b]">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* معلومات إضافية */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <FaCreditCard size={12} />
                    <span>الدفع عند الاستلام متاح</span>
                  </div>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <span className="w-1 h-1 bg-[#f78b9b] rounded-full"></span>
                    الشحن مجاني للطلبات فوق $200
                  </p>
                </div>

                {/* زر إتمام الشراء المحسن */}
                <button className="w-full py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                  <span>إتمام الشراء</span>
                  <FaCreditCard size={16} />
                </button>
                
                {/* طرق الدفع */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 text-center mb-2">طرق الدفع المتاحة</p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="px-2 py-1 bg-gray-100 rounded text-[8px] text-gray-600 font-medium">Visa</div>
                    <div className="px-2 py-1 bg-gray-100 rounded text-[8px] text-gray-600 font-medium">Master</div>
                    <div className="px-2 py-1 bg-gray-100 rounded text-[8px] text-gray-600 font-medium">Mada</div>
                    <div className="px-2 py-1 bg-gray-100 rounded text-[8px] text-gray-600 font-medium">COD</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // حالة العربة الفارغة
          <div className="max-w-md mx-auto text-center py-12">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full blur-2xl opacity-20"></div>
              <div className="relative w-24 h-24 mx-auto bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-full flex items-center justify-center">
                <FaShoppingBag className="text-white text-3xl" />
              </div>
            </div>
            
            <h2 className="text-2xl font-light text-gray-800 mb-2">سلتك فارغة</h2>
            <p className="text-gray-400 text-sm mb-6">لم تقم بإضافة أي منتجات إلى سلتك بعد</p>
            
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-105"
            >
              <span>تصفح المنتجات</span>
              <FaArrowLeft size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;