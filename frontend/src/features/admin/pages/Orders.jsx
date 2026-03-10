import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaEye, FaSearch, FaFilter, FaDownload, FaPrint,
  FaCalendarAlt, FaDollarSign, FaUser, FaBox
} from 'react-icons/fa';
import DataTable from '../../admin/components/common/DataTable';
import StatusBadge from '../../admin/components/common/StatusBadge';
import { orders } from '../../admin/data/mockData';

const Orders = () => {
  const navigate = useNavigate();
  const [orderList, setOrderList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  useEffect(() => {
    setTimeout(() => {
      setOrderList(orders);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredOrders = orderList.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getTotalRevenue = () => {
    return orderList.reduce((sum, order) => sum + order.total, 0);
  };

  const getAverageOrder = () => {
    return (getTotalRevenue() / orderList.length).toFixed(2);
  };

  const columns = [
    {
      header: 'رقم الطلب',
      field: 'id',
      render: (value) => (
        <span className="font-medium text-[#f78b9b]">{value}</span>
      )
    },
    {
      header: 'العميل',
      field: 'customer',
      render: (value, row) => (
        <div>
          <p className="font-medium text-gray-800">{value}</p>
          <p className="text-xs text-gray-400">{row.customerEmail}</p>
        </div>
      )
    },
    {
      header: 'التاريخ',
      field: 'date'
    },
    {
      header: 'المنتجات',
      field: 'itemsCount',
      render: (value) => (
        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
          {value} منتجات
        </span>
      )
    },
    {
      header: 'المجموع',
      field: 'total',
      render: (value) => (
        <span className="font-bold text-[#f78b9b]">${value}</span>
      )
    },
    {
      header: 'حالة الدفع',
      field: 'paymentStatus',
      render: (value) => <StatusBadge status={value} type="payment" />
    },
    {
      header: 'حالة الطلب',
      field: 'status',
      render: (value) => <StatusBadge status={value} />
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            إدارة <span className="font-bold text-[#f78b9b]">الطلبات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            إجمالي الطلبات: {orderList.length} | إجمالي الإيرادات: ${getTotalRevenue()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaDownload size={14} />
            <span>تصدير</span>
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaPrint size={14} />
            <span>طباعة</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#f78b9b]/20 rounded-xl flex items-center justify-center">
              <FaDollarSign className="text-2xl text-[#f78b9b]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">إجمالي الإيرادات</p>
              <p className="text-2xl font-bold text-gray-800">${getTotalRevenue()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-blue-300/10 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <FaBox className="text-2xl text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">متوسط قيمة الطلب</p>
              <p className="text-2xl font-bold text-gray-800">${getAverageOrder()}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-green-300/10 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <FaUser className="text-2xl text-green-500" />
            </div>
            <div>
              <p className="text-sm text-gray-500">إجمالي العملاء</p>
              <p className="text-2xl font-bold text-gray-800">892</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث برقم الطلب أو اسم العميل..."
              className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" size={16} />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">جميع الحالات</option>
              <option value="pending">قيد الانتظار</option>
              <option value="processing">قيد التجهيز</option>
              <option value="shipped">تم الشحن</option>
              <option value="delivered">تم التوصيل</option>
              <option value="cancelled">ملغي</option>
            </select>

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">كل التواريخ</option>
              <option value="today">اليوم</option>
              <option value="week">هذا الأسبوع</option>
              <option value="month">هذا الشهر</option>
            </select>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredOrders}
        loading={loading}
        onRowClick={(row) => navigate(`/admin/orders/${row.id}`)}
        actions={[
          {
            icon: <FaEye size={14} />,
            label: 'عرض التفاصيل',
            onClick: (row) => navigate(`/admin/orders/${row.id}`),
            className: 'text-blue-500 hover:bg-blue-50'
          }
        ]}
      />
    </div>
  );
};

export default Orders;