import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
        <p className="text-sm text-gray-600">{payload[0].payload.name}</p>
        <p className="text-sm font-bold text-[#f78b9b]">
          المبيعات: {payload[0].value} وحدة
        </p>
        <p className="text-xs text-gray-500">
          الإيرادات: ${payload[0].payload.revenue}
        </p>
      </div>
    );
  }
  return null;
};

const TopProductsChart = ({ data }) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <h3 className="text-lg font-medium text-gray-800 mb-4">أفضل المنتجات مبيعاً</h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tick={{ fontSize: 12, fill: '#9CA3AF' }} />
            <YAxis 
              type="category" 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              width={100}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="sales" fill="#f78b9b" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          {data?.slice(0, 3).map((product, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#f78b9b] rounded-full"></span>
              <span className="text-xs text-gray-600 truncate">{product.name}</span>
              <span className="text-xs font-medium text-gray-800 mr-auto">{product.sales}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProductsChart;