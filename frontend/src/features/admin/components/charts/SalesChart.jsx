import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-sm font-bold text-[#f78b9b]">
          المبيعات: ${payload[0].value}
        </p>
        {payload[1] && (
          <p className="text-xs text-gray-500">
            الطلبات: {payload[1].value}
          </p>
        )}
      </div>
    );
  }
  return null;
};

const SalesChart = ({ data }) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
      <h3 className="text-lg font-medium text-gray-800 mb-4">تحليل المبيعات الشهرية</h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f78b9b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f78b9b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              axisLine={{ stroke: '#E5E7EB' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="sales" 
              stroke="#f78b9b" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorSales)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-[#f78b9b] rounded-full"></span>
          <span className="text-sm text-gray-600">المبيعات الشهرية</span>
        </div>
        <span className="text-sm font-medium text-gray-800">
          الإجمالي: ${data?.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default SalesChart;