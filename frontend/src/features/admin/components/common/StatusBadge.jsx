const StatusBadge = ({ status, type = 'order' }) => {
  const statusStyles = {
    // حالات الطلبات
    pending: 'bg-yellow-100 text-yellow-600',
    processing: 'bg-blue-100 text-blue-600',
    shipped: 'bg-purple-100 text-purple-600',
    delivered: 'bg-green-100 text-green-600',
    cancelled: 'bg-red-100 text-red-600',
    
    // حالات المنتجات
    'in-stock': 'bg-green-100 text-green-600',
    'low-stock': 'bg-orange-100 text-orange-600',
    'out-of-stock': 'bg-red-100 text-red-600',
    
    // حالات المستخدمين
    active: 'bg-green-100 text-green-600',
    inactive: 'bg-gray-100 text-gray-600',
    blocked: 'bg-red-100 text-red-600',
    
    // حالات الدفع
    paid: 'bg-green-100 text-green-600',
    unpaid: 'bg-yellow-100 text-yellow-600',
    refunded: 'bg-purple-100 text-purple-600',
    
    // حالات المراجعات - ✅ تم تغيير المفاتيح لتكون فريدة
    review_approved: 'bg-green-100 text-green-600',
    review_pending: 'bg-yellow-100 text-yellow-600',
    review_spam: 'bg-red-100 text-red-600'
  };

  const statusLabels = {
    // حالات الطلبات
    pending: 'قيد الانتظار',
    processing: 'قيد التجهيز',
    shipped: 'تم الشحن',
    delivered: 'تم التوصيل',
    cancelled: 'ملغي',
    
    // حالات المنتجات
    'in-stock': 'متوفر',
    'low-stock': 'منخفض',
    'out-of-stock': 'غير متوفر',
    
    // حالات المستخدمين
    active: 'نشط',
    inactive: 'غير نشط',
    blocked: 'محظور',
    
    // حالات الدفع
    paid: 'مدفوع',
    unpaid: 'غير مدفوع',
    refunded: 'مسترجع',
    
    // حالات المراجعات - ✅ تم تغيير المفاتيح لتكون فريدة
    review_approved: 'مقبول',
    review_pending: 'قيد المراجعة',
    review_spam: 'مزعج'
  };

  // ✅ دالة لاختيار المفتاح المناسب حسب النوع
  const getStatusKey = (status, type) => {
    if (type === 'review') {
      if (status === 'approved') return 'review_approved';
      if (status === 'pending') return 'review_pending';
      if (status === 'spam') return 'review_spam';
    }
    return status;
  };

  const statusKey = getStatusKey(status, type);

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[statusKey] || 'bg-gray-100 text-gray-600'}`}>
      {statusLabels[statusKey] || status}
    </span>
  );
};

export default StatusBadge;