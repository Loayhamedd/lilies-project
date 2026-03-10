import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaDollarSign, FaShoppingCart, FaUsers, FaBox, 
  FaClock, FaExclamationTriangle, FaEye, FaArrowUp,
  FaChartLine, FaStar
} from 'react-icons/fa';
import StatsCard from '../../admin/components/common/StatsCard';
import DataTable from '../../admin/components/common/DataTable';
import StatusBadge from '../../admin/components/common/StatusBadge';
import SalesChart from '../../admin/components/charts/SalesChart';
import TopProductsChart from '../../admin/components/charts/TopProductsChart';
import { storeStats, monthlySales, topProducts, orders, products } from '../../admin/data/mockData';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setRecentOrders(orders.slice(0, 5));
      setLowStockProducts(products.filter(p => p.status === 'low-stock' || p.stock < 10));
      setLoading(false);
    }, 1000);
  }, []);

  const orderColumns = [
    { header: 'رقم الطلب', field: 'id', render: (value) => (
      <span className="font-medium text-[#f78b9b]">{value}</span>
    )},
    { header: 'العميل', field: 'customer' },
    { header: 'التاريخ', field: 'date' },
    { header: 'المجموع', field: 'total', render: (value) => `$${value}` },
    { header: 'الحالة', field: 'status', render: (value) => <StatusBadge status={value} /> },
  ];

  const productColumns = [
    { header: 'المنتج', field: 'name' },
    { header: 'المخزون', field: 'stock', render: (value) => (
      <span className={`font-medium ${value < 5 ? 'text-red-500' : 'text-orange-500'}`}>
        {value} وحدة
      </span>
    )},
    { header: 'السعر', field: 'price', render: (value) => `$${value}` },
    { header: 'الحالة', field: 'status', render: (value) => <StatusBadge status={value} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-light text-gray-800">
          مرحباً بك في <span className="font-bold text-[#f78b9b]">لوحة التحكم</span>
        </h1>
        <div className="text-sm text-gray-400">
          آخر تحديث: {new Date().toLocaleDateString('ar-SA')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="إجمالي المبيعات"
          value={`$${storeStats.totalSales.toLocaleString()}`}
          icon={FaDollarSign}
          change="+12.5%"
          color="from-green-500 to-green-600"
          bgColor="bg-green-50"
        />
        
        <StatsCard
          title="عدد الطلبات"
          value={storeStats.totalOrders}
          icon={FaShoppingCart}
          change="+8.2%"
          color="from-blue-500 to-blue-600"
          bgColor="bg-blue-50"
        />
        
        <StatsCard
          title="المستخدمين"
          value={storeStats.totalUsers}
          icon={FaUsers}
          change="+15.3%"
          color="from-purple-500 to-purple-600"
          bgColor="bg-purple-50"
        />
        
        <StatsCard
          title="المنتجات"
          value={storeStats.totalProducts}
          icon={FaBox}
          change="+3"
          color="from-yellow-500 to-yellow-600"
          bgColor="bg-yellow-50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="الطلبات المعلقة"
          value={storeStats.pendingOrders}
          icon={FaClock}
          change="-3"
          color="from-orange-500 to-orange-600"
          bgColor="bg-orange-50"
        />
        
        <StatsCard
          title="منتجات منخفضة المخزون"
          value={storeStats.lowStockProducts}
          icon={FaExclamationTriangle}
          change="+2"
          color="from-red-500 to-red-600"
          bgColor="bg-red-50"
        />
        
        <StatsCard
          title="متوسط قيمة الطلب"
          value={`$${storeStats.averageOrderValue}`}
          icon={FaChartLine}
          change="+5.2%"
          color="from-teal-500 to-teal-600"
          bgColor="bg-teal-50"
        />
        
        <StatsCard
          title="نسبة التحويل"
          value={`${storeStats.conversionRate}%`}
          icon={FaStar}
          change="+0.4%"
          color="from-pink-500 to-pink-600"
          bgColor="bg-pink-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart data={monthlySales} />
        <TopProductsChart data={topProducts} />
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-800">آخر الطلبات</h2>
          <Link 
            to="/admin/orders" 
            className="text-sm text-[#f78b9b] hover:underline flex items-center gap-1"
          >
            عرض الكل
            <FaArrowUp className="rotate-90" size={12} />
          </Link>
        </div>
        <DataTable
          columns={orderColumns}
          data={recentOrders}
          loading={loading}
          onRowClick={(row) => window.location.href = `/admin/orders/${row.id}`}
          actions={[
            {
              icon: <FaEye size={14} />,
              label: 'عرض',
              onClick: (row) => window.location.href = `/admin/orders/${row.id}`,
              className: 'text-blue-500 hover:bg-blue-50'
            }
          ]}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-medium text-gray-800">منتجات أوشكت على النفاد</h2>
        </div>
        <DataTable
          columns={productColumns}
          data={lowStockProducts}
          loading={loading}
          onRowClick={(row) => window.location.href = `/admin/products/${row.id}`}
        />
      </div>
    </div>
  );
};

export default Dashboard;