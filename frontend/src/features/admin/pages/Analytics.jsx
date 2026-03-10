import { useState, useEffect } from 'react';
import {
  FaDollarSign, FaShoppingCart, FaUsers, FaBox,
  FaArrowUp, FaArrowDown, FaCalendarAlt, FaDownload
} from 'react-icons/fa';
import SalesChart from '../../admin/components/charts/SalesChart';
import TopProductsChart from '../../admin/components/charts/TopProductsChart';
import { monthlySales, topProducts, storeStats } from '../../admin/data/mockData';

const Analytics = () => {
  const [dateRange, setDateRange] = useState('month');
  const [stats, setStats] = useState(storeStats);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            <span className="font-bold text-[#f78b9b]">التحليلات</span> والإحصائيات
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            تحليلات متقدمة لأداء المتجر
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f78b9b]"
          >
            <option value="week">آخر أسبوع</option>
            <option value="month">آخر شهر</option>
            <option value="quarter">آخر 3 أشهر</option>
            <option value="year">آخر سنة</option>
          </select>

          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaDownload size={14} />
            <span>تصدير التقرير</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">إجمالي الإيرادات</p>
              <h3 className="text-3xl font-bold text-gray-800">${stats.totalRevenue}</h3>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                <FaArrowUp size={10} />
                <span>12.5% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <FaDollarSign className="text-2xl text-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">إجمالي الطلبات</p>
              <h3 className="text-3xl font-bold text-gray-800">{stats.totalOrders}</h3>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                <FaArrowUp size={10} />
                <span>8.2% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <FaShoppingCart className="text-2xl text-blue-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">العملاء الجدد</p>
              <h3 className="text-3xl font-bold text-gray-800">+{stats.totalUsers}</h3>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                <FaArrowUp size={10} />
                <span>15.3% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <FaUsers className="text-2xl text-purple-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">نسبة التحويل</p>
              <h3 className="text-3xl font-bold text-gray-800">{stats.conversionRate}%</h3>
              <div className="flex items-center gap-1 mt-2 text-xs text-red-600">
                <FaArrowDown size={10} />
                <span>0.5% عن الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <FaBox className="text-2xl text-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-medium text-gray-800 mb-4">تحليل المبيعات الشهرية</h3>
          <SalesChart data={monthlySales} />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-medium text-gray-800 mb-4">أفضل المنتجات مبيعاً</h3>
          <TopProductsChart data={topProducts} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-medium text-gray-800 mb-4">توزيع الطلبات حسب الفئة</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">العناية بالبشرة</span>
                <span className="text-sm font-medium text-gray-800">35%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#f78b9b] rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">المكياج</span>
                <span className="text-sm font-medium text-gray-800">28%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFDAB9] rounded-full" style={{ width: '28%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">الأدوات</span>
                <span className="text-sm font-medium text-gray-800">22%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-purple-400 rounded-full" style={{ width: '22%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">البوكسات</span>
                <span className="text-sm font-medium text-gray-800">15%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-400 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-medium text-gray-800 mb-4">نمو المستخدمين</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm text-gray-500">هذا الشهر</p>
                <p className="text-2xl font-bold text-gray-800">+156</p>
              </div>
              <div className="text-green-600 flex items-center gap-1">
                <FaArrowUp size={12} />
                <span className="text-sm">+15%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm text-gray-500">الشهر الماضي</p>
                <p className="text-2xl font-bold text-gray-800">+135</p>
              </div>
              <div className="text-green-600 flex items-center gap-1">
                <FaArrowUp size={12} />
                <span className="text-sm">+12%</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm text-gray-500">إجمالي المستخدمين</p>
                <p className="text-2xl font-bold text-gray-800">892</p>
              </div>
              <div className="text-gray-400 text-sm">
                منذ 2024
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-2xl p-6 text-center">
          <FaCalendarAlt className="text-[#f78b9b] text-3xl mx-auto mb-3" />
          <p className="text-sm text-gray-500 mb-1">أفضل يوم للمبيعات</p>
          <p className="text-xl font-bold text-gray-800">الجمعة</p>
          <p className="text-xs text-gray-400 mt-2">متوسط المبيعات: $1,250</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-blue-300/10 rounded-2xl p-6 text-center">
          <FaShoppingCart className="text-blue-500 text-3xl mx-auto mb-3" />
          <p className="text-sm text-gray-500 mb-1">أفضل وقت للطلبات</p>
          <p className="text-xl font-bold text-gray-800">8:00 - 10:00 مساءً</p>
          <p className="text-xs text-gray-400 mt-2">أكثر من 45 طلب يومياً</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-purple-300/10 rounded-2xl p-6 text-center">
          <FaUsers className="text-purple-500 text-3xl mx-auto mb-3" />
          <p className="text-sm text-gray-500 mb-1">أكثر المدن نشاطاً</p>
          <p className="text-xl font-bold text-gray-800">الرياض</p>
          <p className="text-xs text-gray-400 mt-2">38% من إجمالي الطلبات</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;