import { useState, useEffect } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaCopy, FaSearch,
  FaFilter, FaTag, FaPercent, FaCalendarAlt,
  FaUsers, FaCheck, FaTimes
} from 'react-icons/fa';
import DataTable from '../../admin/components/common/DataTable';
import StatusBadge from '../../admin/components/common/StatusBadge';
import ConfirmModal from '../../admin/components/common/ConfirmModal';
import { coupons } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const Coupons = () => {
  const [couponList, setCouponList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [couponToDelete, setCouponToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const [formData, setFormData] = useState({
    code: '',
    discount: '',
    type: 'percentage',
    expiryDate: '',
    maxUses: '',
    description: ''
  });

  useEffect(() => {
    setTimeout(() => {
      setCouponList(coupons);
      setLoading(false);
    }, 1000);
  }, []);

  const handleOpenModal = (coupon = null) => {
    if (coupon) {
      setEditingCoupon(coupon);
      setFormData({
        code: coupon.code,
        discount: coupon.discount,
        type: coupon.type,
        expiryDate: coupon.expiryDate,
        maxUses: coupon.maxUses,
        description: coupon.description || ''
      });
    } else {
      setEditingCoupon(null);
      setFormData({
        code: '',
        discount: '',
        type: 'percentage',
        expiryDate: '',
        maxUses: '',
        description: ''
      });
    }
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (editingCoupon) {
      setCouponList(couponList.map(c => 
        c.id === editingCoupon.id ? { ...c, ...formData } : c
      ));
      toast.success('تم تعديل الكوبون بنجاح');
    } else {
      const newCoupon = {
        id: Math.max(...couponList.map(c => c.id)) + 1,
        ...formData,
        usageCount: 0,
        status: 'active'
      };
      setCouponList([...couponList, newCoupon]);
      toast.success('تم إضافة الكوبون بنجاح');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setCouponList(couponList.filter(c => c.id !== id));
    toast.success('تم حذف الكوبون بنجاح');
    setShowDeleteModal(false);
  };

  const handleDuplicate = (coupon) => {
    const newCoupon = {
      ...coupon,
      id: Math.max(...couponList.map(c => c.id)) + 1,
      code: `${coupon.code}-COPY`,
      usageCount: 0
    };
    setCouponList([...couponList, newCoupon]);
    toast.success('تم نسخ الكوبون بنجاح');
  };

  const handleToggleStatus = (coupon) => {
    const newStatus = coupon.status === 'active' ? 'expired' : 'active';
    setCouponList(couponList.map(c => 
      c.id === coupon.id ? { ...c, status: newStatus } : c
    ));
    toast.success(`تم ${newStatus === 'active' ? 'تفعيل' : 'إلغاء'} الكوبون`);
  };

  const filteredCoupons = couponList.filter(coupon => {
    const matchesSearch = coupon.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || coupon.type === selectedType;
    return matchesSearch && matchesType;
  });

  const columns = [
    {
      header: 'كود الكوبون',
      field: 'code',
      render: (value) => (
        <span className="font-mono font-bold text-[#f78b9b]">{value}</span>
      )
    },
    {
      header: 'قيمة الخصم',
      field: 'discount',
      render: (value, row) => (
        <span className="font-medium">
          {row.type === 'percentage' ? `${value}%` : `$${value}`}
        </span>
      )
    },
    {
      header: 'النوع',
      field: 'type',
      render: (value) => (
        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
          {value === 'percentage' ? 'نسبة مئوية' : 'مبلغ ثابت'}
        </span>
      )
    },
    {
      header: 'تاريخ الانتهاء',
      field: 'expiryDate'
    },
    {
      header: 'الاستخدام',
      field: 'usageCount',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <span className="font-medium">{value}</span>
          <span className="text-xs text-gray-400">/ {row.maxUses}</span>
        </div>
      )
    },
    {
      header: 'الحالة',
      field: 'status',
      render: (value) => <StatusBadge status={value} />
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            إدارة <span className="font-bold text-[#f78b9b]">الكوبونات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            إجمالي الكوبونات: {couponList.length}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl text-sm hover:bg-[#ff9eb0] transition-all flex items-center gap-2"
        >
          <FaPlus size={14} />
          <span>إضافة كوبون</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بكود الكوبون..."
              className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" size={16} />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">جميع الأنواع</option>
              <option value="percentage">نسبة مئوية</option>
              <option value="fixed">مبلغ ثابت</option>
            </select>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredCoupons}
        loading={loading}
        actions={[
          {
            icon: <FaEdit size={14} />,
            label: 'تعديل',
            onClick: (row) => handleOpenModal(row),
            className: 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaCopy size={14} />,
            label: 'نسخ',
            onClick: (row) => handleDuplicate(row),
            className: 'text-blue-500 hover:bg-blue-50'
          },
          {
            icon: (row) => row.status === 'active' ? <FaTimes size={14} /> : <FaCheck size={14} />,
            label: (row) => row.status === 'active' ? 'تعطيل' : 'تفعيل',
            onClick: (row) => handleToggleStatus(row),
            className: (row) => row.status === 'active' 
              ? 'text-orange-500 hover:bg-orange-50' 
              : 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaTrash size={14} />,
            label: 'حذف',
            onClick: (row) => {
              setCouponToDelete(row);
              setShowDeleteModal(true);
            },
            className: 'text-red-500 hover:bg-red-50'
          }
        ]}
      />

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full mx-4 shadow-2xl">
            <h3 className="text-xl font-medium text-gray-800 mb-4">
              {editingCoupon ? 'تعديل الكوبون' : 'إضافة كوبون جديد'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  كود الكوبون
                </label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  placeholder="WELCOME20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    قيمة الخصم
                  </label>
                  <input
                    type="number"
                    value={formData.discount}
                    onChange={(e) => setFormData({...formData, discount: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                    placeholder="20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    النوع
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  >
                    <option value="percentage">نسبة مئوية (%)</option>
                    <option value="fixed">مبلغ ثابت ($)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تاريخ الانتهاء
                  </label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الحد الأقصى للاستخدام
                  </label>
                  <input
                    type="number"
                    value={formData.maxUses}
                    onChange={(e) => setFormData({...formData, maxUses: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                    placeholder="100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف (اختياري)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  placeholder="وصف الكوبون..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
              >
                حفظ
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDelete(couponToDelete.id)}
        title="حذف الكوبون"
        message={`هل أنت متأكد من حذف الكوبون "${couponToDelete?.code}"؟`}
        type="danger"
      />
    </div>
  );
};

export default Coupons;