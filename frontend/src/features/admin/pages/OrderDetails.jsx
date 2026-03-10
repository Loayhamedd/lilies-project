import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaArrowRight, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaBox, FaDollarSign, FaTruck, FaCheck, FaTimes,
  FaPrint, FaDownload, FaCreditCard
} from 'react-icons/fa';
import StatusBadge from '../../admin/components/common/StatusBadge';
import { orders, orderDetails } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const foundOrder = orders.find(o => o.id === id);
      const foundDetails = orderDetails[id];
      setOrder(foundOrder);
      setDetails(foundDetails);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleUpdateStatus = (newStatus) => {
    toast.success(`تم تحديث حالة الطلب إلى ${newStatus}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl text-gray-600">الطلب غير موجود</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/orders')}
          className="flex items-center gap-2 text-gray-600 hover:text-[#f78b9b] transition-colors"
        >
          <FaArrowRight size={16} />
          <span>العودة للطلبات</span>
        </button>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaPrint size={14} />
            <span>طباعة الفاتورة</span>
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaDownload size={14} />
            <span>تحميل PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-[#f78b9b]/5 to-[#FFDAB9]/5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-light text-gray-800">
                تفاصيل الطلب <span className="font-bold text-[#f78b9b]">{order.id}</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1">{order.date}</p>
            </div>
            <StatusBadge status={order.status} />
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <FaBox className="text-[#f78b9b]" />
                المنتجات
              </h3>
              <div className="space-y-3">
                {details?.products.map((product, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-white rounded-xl">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{product.name}</h4>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-gray-500">الكمية: {product.quantity}</span>
                        <span className="text-sm font-bold text-[#f78b9b]">${product.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <FaUser className="text-[#f78b9b]" />
                معلومات العميل
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FaUser className="text-gray-400 text-sm" />
                  <span className="text-sm text-gray-600">{order.customer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaEnvelope className="text-gray-400 text-sm" />
                  <span className="text-sm text-gray-600">{order.customerEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaPhone className="text-gray-400 text-sm" />
                  <span className="text-sm text-gray-600">{order.customerPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-400 text-sm" />
                  <span className="text-sm text-gray-600">{order.address}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <FaDollarSign className="text-[#f78b9b]" />
                ملخص الدفع
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">المجموع الفرعي</span>
                  <span className="font-medium">${details?.subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">الشحن</span>
                  <span className="font-medium">${details?.shipping}</span>
                </div>
                <div className="border-t border-gray-200 my-2 pt-2">
                  <div className="flex justify-between">
                    <span className="font-medium">الإجمالي</span>
                    <span className="text-xl font-bold text-[#f78b9b]">${order.total}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                  <FaCreditCard />
                  <span>طريقة الدفع: {details?.paymentMethod}</span>
                </div>
                <div className="mt-2">
                  <StatusBadge status={order.paymentStatus} type="payment" />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <FaTruck className="text-[#f78b9b]" />
                تحديث حالة الطلب
              </h3>
              <div className="space-y-2">
                {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleUpdateStatus(status)}
                    className={`w-full px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between ${
                      order.status === status
                        ? 'bg-[#f78b9b] text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>
                      {status === 'pending' && 'قيد الانتظار'}
                      {status === 'processing' && 'قيد التجهيز'}
                      {status === 'shipped' && 'تم الشحن'}
                      {status === 'delivered' && 'تم التوصيل'}
                      {status === 'cancelled' && 'ملغي'}
                    </span>
                    {order.status === status && <FaCheck size={12} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;