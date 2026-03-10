import { FaTruck, FaGift, FaLeaf } from 'react-icons/fa';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const ValuePropBar = () => {
  const items = [
    { 
      icon: FaTruck, 
      title: 'توصيل سريع',
      text: 'لكل مكان في العالم',
      gradient: 'from-[#FFB6C1] to-[#FFDAB9]',
      delay: '0'
    },
    { 
      icon: FaGift, 
      title: 'هدايا مميزة',
      text: 'عند الشراء بقيمة معينة',
      gradient: 'from-[#FFDAB9] to-[#FFB6C1]',
      delay: '150'
    },
    { 
      icon: FaLeaf, 
      title: 'تجربة فريدة',
      text: 'تسوق هادئ وأنيق',
      gradient: 'from-[#FFB6C1] to-[#FFDAB9]',
      delay: '300'
    },
  ];

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      
      {/* خلفية ناعمة - مثل الـ Hero */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FFB6C1]/5 via-transparent to-[#FFDAB9]/5"></div>
        
        {/* عناصر زخرفية - أخف */}
        <div className="absolute top-20 right-20 w-40 h-40 border border-[#FFB6C1]/10 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-60 h-60 border border-[#FFDAB9]/10 rounded-full"></div>
        
        {/* نقاط صغيرة */}
        <div className="absolute top-40 left-1/4 w-1 h-1 bg-[#FFB6C1]/20 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-[#FFDAB9]/20 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">

        {/* عنوان القسم - مثل الـ Hero */}
        <div className="text-center mb-8">
          <div className="inline-block relative">
            <LilyIcon className="w-11 h-11 text-[#FFB6C1]/20 absolute -top-6 -right-6" />
            <LilyIcon className="w-8 h-8 text-[#FFB6C1] mx-auto mb-3 relative z-10" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-2">
            لماذا <span className="font-bold bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] bg-clip-text text-transparent">LILIES</span>؟
          </h2>
          
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            تجربة تسوق فريدة مصممة خصيصاً لإبراز جمالك
          </p>
          
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        {/* بطاقات القيم - تصميم أنظف */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group relative"
              style={{ animationDelay: `${item.delay}ms` }}
            >
              <div className="relative bg-white rounded-2xl p-6 text-center 
                            shadow-[0_4px_20px_rgba(0,0,0,0.02)] 
                            hover:shadow-[0_15px_30px_rgba(255,182,193,0.1)] 
                            transition-all duration-500
                            border border-gray-100
                            transform hover:-translate-y-1">
                
                {/* الأيقونة - تصميم أنظف */}
                <div className="relative mb-5">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-xl opacity-10 group-hover:opacity-20 blur-md transition-all duration-500"></div>
                  
                  <div className="relative w-16 h-16 mx-auto 
                                bg-white
                                rounded-xl
                                flex items-center justify-center
                                shadow-sm
                                group-hover:scale-110 
                                transition-all duration-500
                                border border-[#FFB6C1]/10">
                    <item.icon className="text-2xl text-[#FFB6C1] group-hover:text-[#FFDAB9] transition-colors duration-500" />
                  </div>
                </div>
                
                {/* النصوص */}
                <h3 className="text-xl font-medium text-gray-800 mb-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.text}
                </p>
                
                {/* زخرفة بسيطة عند التحويم */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex gap-1">
                    <LilyIcon className="w-2 h-2 text-[#FFB6C1]" />
                    <LilyIcon className="w-2 h-2 text-[#FFDAB9]" />
                    <LilyIcon className="w-2 h-2 text-[#FFB6C1]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* شريط الثقة - مثل الـ Hero */}
        <div className="mt-12  text-center">
          <div className="inline-flex items-center gap-3  bg-white/50 rounded-full">
            <span className="w-1.5 h-1.5 bg-[#FFB6C1] rounded-full"></span>
            <p className="text-gray-400 text-xs">أكثر من 10,000 عميلة واثقة في خدماتنا</p>
            <span className="w-1.5 h-1.5 bg-[#FFDAB9] rounded-full"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropBar;