import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaTrash, FaMinus, FaPlus, FaShoppingBag, 
  FaArrowLeft, FaTruck, 
  FaShieldAlt, FaUndo, FaTimes, FaMoneyBillWave,
  FaClock, FaInfoCircle, FaWhatsapp
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useCart } from '../../../core/context/CartContext';
import { useAuth } from '../../../core/context/AuthContext';
import { createOrder } from '../../../core/api/orders';
import { createCustomBox } from '../../../core/api/customBox';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity,
    subtotal,
    totalDiscount,
    clearCart
  } = useCart();
  const { isLoggedIn, user } = useAuth();

  // حالات الطلب
  const [orderLoading, setOrderLoading] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  
  // طريقة الدفع
  const [paymentMethod, setPaymentMethod] = useState('cash');

  // بيانات الشحن
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });

  // معلومات واتساب - تم التحديث إلى 0984887615
  const whatsappNumber = '0984887615';
  const whatsappDisplay = '0984 887 615';

  // إنشاء الطلب - مع إضافة userId إلى shippingAddress
  const handlePlaceOrder = async () => {
    if (!isLoggedIn) {
      toast.warning('يجب تسجيل الدخول أولاً');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      toast.warning('سلتك فارغة');
      return;
    }

    if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address) {
      toast.warning('الرجاء إكمال بيانات الشحن');
      return;
    }

    setOrderLoading(true);

    try {
      let customBoxId = null;
      let customBoxItem = null;
      
      // البحث عن بوكس مخصص في السلة
      customBoxItem = cartItems.find(item => 
        item.id && item.id.toString().startsWith('custom-')
      );
      
      console.log('🔍 البحث عن بوكس مخصص:', customBoxItem);
      
      if (customBoxItem) {
        console.log('📦 تم العثور على بوكس مخصص:', customBoxItem);
        
        const customItems = customBoxItem.customItems || [];
        console.log('📦 مكونات البوكس:', customItems);
        
        if (customItems.length === 0) {
          toast.error('البوكس المخصص لا يحتوي على منتجات');
          setOrderLoading(false);
          return;
        }
        
        // إنشاء custom-box في Strapi أولاً
        console.log('📤 إرسال طلب إنشاء custom-box إلى Strapi...');
        
        const boxResult = await createCustomBox({
          name: customBoxItem.name || 'بوكس مخصص',
          items: customItems,
          total: customBoxItem.price,
          message: customBoxItem.message || '',
          occasion: customBoxItem.occasion || 'general',
          ribbonColor: customBoxItem.ribbonColor || '',
          packaging: customBoxItem.packaging || 'standard'
        });
        
        console.log('📥 نتيجة إنشاء custom-box:', boxResult);
        
        if (boxResult.success) {
          customBoxId = boxResult.id;
          console.log('✅ تم إنشاء البوكس المخصص، ID:', customBoxId);
          
          if (!customBoxId) {
            console.error('❌ customBoxId هو undefined!');
            toast.error('فشل الحصول على معرف البوكس المخصص');
            setOrderLoading(false);
            return;
          }
        } else {
          console.error('❌ فشل إنشاء البوكس المخصص:', boxResult.error);
          toast.error('فشل إنشاء البوكس المخصص: ' + (boxResult.error || 'خطأ غير معروف'));
          setOrderLoading(false);
          return;
        }
      } else {
        console.log('📦 لا يوجد بوكس مخصص في السلة');
      }
      
      // حساب المجموع النهائي - استخدام subtotal مباشرة بدون خصم
      const finalTotal = subtotal;

      // تجهيز بيانات الطلب - مع إضافة userId إلى shippingAddress
      const orderData = {
        data: {
          items: cartItems.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            type: item.type || 'product'
          })),
          total: finalTotal,
          orderStatus: 'pending',
          paymentStatus: 'unpaid',
          shippingAddress: {
            fullName: shippingAddress.fullName,
            phone: shippingAddress.phone,
            address: shippingAddress.address,
            city: shippingAddress.city,
            notes: shippingAddress.notes || '',
            paymentMethod: paymentMethod,
            userId: user.id,
            userEmail: user.email
          },
          orderDate: new Date().toISOString()
        }
      };

      // ربط custom-box إذا كان موجوداً
      if (customBoxId) {
        orderData.data.custom_box = customBoxId;
        console.log('🔗 تم ربط البوكس المخصص بالطلب:', customBoxId);
      }

      console.log('📤 إرسال طلب:', JSON.stringify(orderData, null, 2));

      // إرسال الطلب
      const result = await createOrder(orderData);
      console.log('📥 نتيجة الطلب:', result);

      if (result.success && result.data) {
        console.log('✅ الطلب تم بنجاح:', result.data);
        
        const completedOrder = {
          ...orderData.data,
          id: result.data.id,
          documentId: result.data.documentId,
          paymentMethod: paymentMethod,
          custom_box: customBoxId ? {
            id: customBoxId,
            items: customBoxItem?.customItems || [],
            message: customBoxItem?.message || '',
            occasion: customBoxItem?.occasion || '',
            ribbonColor: customBoxItem?.ribbonColor || ''
          } : null
        };
        
        setLastOrder(completedOrder);
        clearCart();
        setShowOrderModal(true);
        
        toast.success('تم إنشاء طلبك بنجاح!');
      } else {
        console.error('❌ فشل إنشاء الطلب:', result.error);
        toast.error(result.error || 'فشل إنشاء الطلب');
      }
    } catch (error) {
      console.error('❌ خطأ:', error);
      toast.error('حدث خطأ. يرجى المحاولة مرة أخرى');
    } finally {
      setOrderLoading(false);
    }
  };

  // حساب المجموع النهائي - استخدام subtotal مباشرة
  const finalTotal = subtotal;

  const OrderModal = ({ order, onClose }) => {
    if (!order) return null;
    
    const getPaymentMethodName = (method) => {
      switch(method) {
        case 'cash': return 'الدفع عند الاستلام';
        case 'horem': return 'الهرم';
        case 'fouad': return 'الفؤاد';
        case 'sham': return 'شام كاش (قريباً)';
        default: return 'الدفع عند الاستلام';
      }
    };
    
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">تم تأكيد طلبك! 🎉</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <FaTimes size={24} />
              </button>
            </div>
            
            <div className="bg-gradient-to-r from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-4 mb-4">
              <p className="text-center text-gray-600">رقم الطلب: <span className="font-bold text-[#f78b9b]">{order.documentId || order.id}</span></p>
            </div>
            
            <div className="space-y-4 mb-4">
              <h4 className="font-medium text-gray-800">المنتجات:</h4>
              {order.items?.map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <span className="text-2xl">🛍️</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-400">الكمية: {item.quantity}</p>
                      {item.type === 'custom-box' && (
                        <span className="inline-block mt-1 text-[10px] bg-pink-100 text-[#f78b9b] px-2 py-0.5 rounded-full">
                          🎁 بوكس مخصص
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-[#f78b9b]">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  {item.type === 'custom-box' && order.custom_box && (
                    <div className="mt-2 mr-12 bg-pink-50/50 rounded-lg p-2">
                      <p className="text-xs font-medium text-[#f78b9b] mb-1">تفاصيل البوكس:</p>
                      <div className="space-y-0.5 text-xs">
                        {order.custom_box.items?.map((boxItem, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{boxItem.name}</span>
                            <span className="text-gray-600">× {boxItem.quantity}</span>
                          </div>
                        ))}
                        {order.custom_box.message && (
                          <p className="mt-1 text-gray-600 border-t border-pink-100 pt-1">
                            💬 {order.custom_box.message}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">المجموع الفرعي:</span>
                <span className="font-medium">${order.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2) || 0}</span>
              </div>
              
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">الإجمالي النهائي:</span>
                  <span className="text-xl font-bold text-[#f78b9b]">${order.total?.toFixed(2) || 0}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                <FaTruck className="text-blue-500" />
                بيانات الشحن
              </h4>
              <p className="text-sm text-gray-600">{order.shippingAddress?.fullName}</p>
              <p className="text-sm text-gray-600">{order.shippingAddress?.phone}</p>
              <p className="text-sm text-gray-600">{order.shippingAddress?.address}</p>
              <p className="text-sm text-gray-600">{order.shippingAddress?.city}</p>
              {order.shippingAddress?.notes && (
                <p className="text-sm text-gray-500 mt-2">ملاحظات: {order.shippingAddress.notes}</p>
              )}
              <p className="text-sm text-gray-600 mt-2">
                طريقة الدفع: {getPaymentMethodName(order.shippingAddress?.paymentMethod)}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                متابعة التسوق
              </button>
              <button
                onClick={() => {
                  onClose();
                  navigate('/account?tab=orders');
                }}
                className="flex-1 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                عرض الطلبات
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">يجب تسجيل الدخول</h2>
          <p className="text-gray-500 mb-6">لإتمام عملية الشراء، الرجاء تسجيل الدخول أولاً</p>
          <Link
            to="/login"
            className="inline-block px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg transition-all"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-block relative mb-4">
            <LilyIcon className="w-14 h-14 text-[#f78b9b]/20 absolute -top-5 -right-5 animate-pulse" />
            <div className="relative z-10">
              <span className="text-6xl filter drop-shadow-lg">🛒</span>
            </div>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-3">
            سلة <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent text-4xl">التسوق</span>
          </h1>
          
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            {cartItems.length} {cartItems.length === 1 ? 'منتج' : 'منتجات'} في سلتك
          </p>
          
          <div className="w-20 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        {cartItems.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* القسم الأيمن - ثابت أثناء السكرول */}
            <div className="w-full lg:flex-1 overflow-y-auto max-h-[calc(100vh-300px)]">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gradient-to-r from-[#f78b9b]/5 to-[#FFDAB9]/5">
                        <th className="text-right px-4 py-5 text-gray-600 text-base font-medium">المنتج</th>
                        <th className="text-center px-4 py-5 text-gray-600 text-base font-medium">السعر</th>
                        <th className="text-center px-4 py-5 text-gray-600 text-base font-medium">الكمية</th>
                        <th className="text-center px-4 py-5 text-gray-600 text-base font-medium">المجموع</th>
                        <th className="text-center px-4 py-5 w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item, index) => (
                        <tr key={item.id} className={`border-b border-gray-50 hover:bg-[#f78b9b]/5 transition-colors ${index === cartItems.length - 1 ? 'border-b-0' : ''}`}>
                          <td className="px-4 py-5">
                            <div className="flex items-center gap-4">
                              <div className="relative">
                                <img
                                  src={item.image || 'https://via.placeholder.com/100'}
                                  alt={item.name}
                                  className="w-20 h-20 object-cover rounded-xl border border-gray-200"
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/100';
                                  }}
                                />
                                <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#f78b9b] rounded-full flex items-center justify-center text-white text-sm font-bold">
                                  {item.quantity}
                                </div>
                              </div>
                              <div>
                                <h3 className="text-base font-medium text-gray-800 mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-400">{item.brand}</p>
                                {item.id && item.id.toString().startsWith('custom-') && (
                                  <span className="text-xs bg-pink-100 text-[#f78b9b] px-2 py-0.5 rounded-full inline-block mt-1">
                                    🎁 بوكس مخصص
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-5 text-center">
                            <div>
                              <span className="text-base font-bold text-gray-800">${item.price.toFixed(2)}</span>
                              {item.oldPrice && (
                                <span className="text-sm text-gray-400 line-through block">${item.oldPrice.toFixed(2)}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-5">
                            <div className="flex items-center justify-center border border-gray-200 rounded-full w-28 mx-auto bg-white">
                              <button
                                onClick={() => decreaseQuantity(item.id)}
                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-[#f78b9b] transition-colors"
                              >
                                <FaMinus size={12} />
                              </button>
                              <span className="w-10 text-center text-base font-medium text-gray-700">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => increaseQuantity(item.id)}
                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-[#f78b9b] transition-colors"
                              >
                                <FaPlus size={12} />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-5 text-center">
                            <span className="text-base font-bold text-[#f78b9b]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-5 text-center">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                            >
                              <FaTrash size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="flex items-center justify-between p-5 bg-gray-50/50 border-t border-gray-100">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white rounded-full text-base text-gray-600 hover:text-[#f78b9b] hover:shadow-md transition-all"
                  >
                    <FaArrowLeft size={14} />
                    <span>متابعة التسوق</span>
                  </Link>
                  
                  <button
                    onClick={clearCart}
                    className="inline-flex items-center gap-2 px-5 py-3 text-base text-red-500 hover:bg-red-50 rounded-full transition-all"
                  >
                    <FaTrash size={14} />
                    <span>تفريغ العربة</span>
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
                  <FaTruck className="text-[#f78b9b] text-xl mx-auto mb-2" />
                  <p className="text-sm text-gray-500">شحن سريع</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-100">
                  <FaShieldAlt className="text-[#f78b9b] text-xl mx-auto mb-2" />
                  <p className="text-sm text-gray-500">دفع آمن</p>
                </div>
              </div>
            </div>

            {/* القسم الأيسر - ثابت */}
            <div className="w-full lg:w-96">
              
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 mb-6">
                <h3 className="text-xl font-medium text-gray-800 mb-4">بيانات الشحن</h3>
                
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="الاسم الكامل"
                    value={shippingAddress.fullName}
                    onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] text-base"
                  />
                  <input
                    type="tel"
                    placeholder="رقم الجوال"
                    value={shippingAddress.phone}
                    onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] text-base"
                  />
                  <input
                    type="text"
                    placeholder="العنوان"
                    value={shippingAddress.address}
                    onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] text-base"
                  />
                  <input
                    type="text"
                    placeholder="المدينة"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] text-base"
                  />
                  <textarea
                    placeholder="ملاحظات (اختياري)"
                    value={shippingAddress.notes}
                    onChange={(e) => setShippingAddress({...shippingAddress, notes: e.target.value})}
                    rows="2"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] resize-none text-base"
                  />
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 mb-6">
                <h3 className="text-xl font-medium text-gray-800 mb-4 flex items-center gap-2">
                  <FaMoneyBillWave className="text-[#f78b9b]" />
                  طرق الدفع
                </h3>
                
                <div className="space-y-3">
                  {/* الدفع عند الاستلام */}
                  <label className={`flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'cash' 
                      ? 'border-[#f78b9b] bg-[#f78b9b]/5' 
                      : 'border-gray-200 hover:border-[#f78b9b]/50'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="ml-3 w-5 h-5 text-[#f78b9b] focus:ring-[#f78b9b]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <FaMoneyBillWave className="text-green-600 text-lg" />
                        <span className="text-base font-medium text-gray-800">الدفع عند الاستلام</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">ادفع نقداً عند استلام الطلب</p>
                    </div>
                  </label>

                  {/* الهرم */}
                  <label className={`flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'horem' 
                      ? 'border-[#f78b9b] bg-[#f78b9b]/5' 
                      : 'border-gray-200 hover:border-[#f78b9b]/50'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="horem"
                      checked={paymentMethod === 'horem'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="ml-3 w-5 h-5 text-[#f78b9b] focus:ring-[#f78b9b]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🏛️</span>
                        <span className="text-base font-medium text-gray-800">الهرم</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                        <FaWhatsapp className="text-green-500 text-base" />
                        تواصل عبر  واتساب: {whatsappDisplay}
                      </p>
                    </div>
                  </label>

                  {/* الفؤاد */}
                  <label className={`flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'fouad' 
                      ? 'border-[#f78b9b] bg-[#f78b9b]/5' 
                      : 'border-gray-200 hover:border-[#f78b9b]/50'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="fouad"
                      checked={paymentMethod === 'fouad'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="ml-3 w-5 h-5 text-[#f78b9b] focus:ring-[#f78b9b]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">❤️</span>
                        <span className="text-base font-medium text-gray-800">الفؤاد</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                        <FaWhatsapp className="text-green-500 text-base" />
                        تواصل عبر واتساب: {whatsappDisplay}
                      </p>
                    </div>
                  </label>

                  {/* شام كاش (قريباً) */}
                  <label className={`flex items-center p-5 border-2 rounded-xl cursor-not-allowed opacity-60 border-gray-200 bg-gray-50`}>
                    <input
                      type="radio"
                      disabled
                      className="ml-3 w-5 h-5"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <FaClock className="text-orange-500 text-lg" />
                        <span className="text-base font-medium text-gray-800">شام كاش</span>
                        <span className="text-sm bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">قريباً</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">ستتوفر خدمة شام كاش قريباً</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <FaShoppingBag className="text-[#f78b9b] text-xl" />
                  <h2 className="text-xl font-medium text-gray-800">ملخص الطلب</h2>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-base">
                    <span className="text-gray-500">المجموع الفرعي:</span>
                    <span className="font-medium text-gray-800">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  {totalDiscount > 0 && (
                    <div className="flex items-center justify-between text-base">
                      <span className="text-gray-500">خصم المنتجات:</span>
                      <span className="font-medium text-green-600">-${totalDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-3"></div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-800">الإجمالي:</span>
                    <span className="text-3xl font-bold text-[#f78b9b]">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* ملاحظة الشحن - تمت إضافتها هنا */}
                <div className="space-y-2 mb-6 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <FaTruck className="text-blue-500 text-base" />
                    <span className="font-medium text-blue-700">ملاحظة هامة:</span>
                  </p>
                  <p className="text-sm text-gray-600 pr-7">
                    أجور الشحن تدفع لشركة الشحن عند الاستلام، وهي غير مشمولة في إجمالي الطلب.
                  </p>
                </div>

                {/* نص التواصل */}
                <div className="space-y-2 mb-6 p-3 bg-[#f78b9b]/10 rounded-xl">
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <FaWhatsapp className="text-[#f78b9b] text-base" /> 
                    <span>للتواصل والاستفسار عبر واتس اب</span>
                  </p>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={orderLoading || cartItems.length === 0}
                  className="w-full py-4 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl text-lg font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {orderLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري إنشاء الطلب...</span>
                    </div>
                  ) : (
                    <span>تأكيد الطلب</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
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

      {showOrderModal && <OrderModal order={lastOrder} onClose={() => setShowOrderModal(false)} />}
    </div>
  );
};

export default CheckoutPage;