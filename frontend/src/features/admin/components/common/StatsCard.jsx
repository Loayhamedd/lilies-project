import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, change, color = 'from-[#f78b9b] to-[#FFDAB9]', bgColor = 'bg-[#f78b9b]/10' }) => {
  const isPositive = change?.startsWith('+');
  const isNegative = change?.startsWith('-');

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
          
          {change && (
            <div className={`flex items-center gap-1 mt-2 text-xs ${
              isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-500'
            }`}>
              <span>{change}</span>
              <span className="text-gray-400">عن الأمس</span>
            </div>
          )}
        </div>
        
        <div className={`w-14 h-14 ${bgColor} rounded-2xl flex items-center justify-center`}>
          <Icon className={`text-2xl text-${color.split(' ')[0].replace('from-', '')}`} />
        </div>
      </div>

      {/* شريط التقدم الصغير */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${color} rounded-full`}
            style={{ width: '65%' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;