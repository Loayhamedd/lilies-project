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
        
        {/* عناصر زخرفية - أكبر */}
        <div className="absolute top-20 right-20 w-64 h-64 border border-[#FFB6C1]/10 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-74 h-74 border border-[#FFDAB9]/10 rounded-full"></div>
        
        {/* نقاط صغيرة */}
        <div className="absolute top-40 left-1/4 w-2 h-2 bg-[#FFB6C1]/20 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-3 h-3 bg-[#FFDAB9]/20 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">

        {/* عنوان القسم - مكبر */}
        <div className="text-center mb-12">
          <div className="inline-block relative">
            <LilyIcon className="w-18 h-18 text-[#FFB6C1]/20 absolute -top-7 -right-7" />
            <LilyIcon className="w-14 h-14 text-[#FFB6C1] mx-auto mb-4 relative z-10" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-3">
            لماذا <span className="font-bold bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] bg-clip-text text-transparent text-5xl">LILIES</span>؟
          </h2>
          
          <p className="text-gray-500 text-2xl max-w-2xl mx-auto ">
            تجربة تسوق فريدة مصممة خصيصاً لإبراز جمالك
          </p>
          
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        {/* بطاقات القيم - مكبرة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group relative"
              style={{ animationDelay: `${item.delay}ms` }}
            >
              <div className="relative bg-white rounded-2xl p-12 text-center 
                            shadow-[0_4px_20px_rgba(0,0,0,0.02)] 
                            hover:shadow-[0_15px_30px_rgba(255,182,193,0.1)] 
                            transition-all duration-500
                            border border-gray-100
                            transform hover:-translate-y-2">
                
                {/* الأيقونة - مكبرة */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-xl opacity-10 group-hover:opacity-20 blur-md transition-all duration-500"></div>
                  
                  <div className="relative w-22 h-22 mx-auto 
                                bg-white
                                rounded-xl
                                flex items-center justify-center
                                shadow-md
                                group-hover:scale-110 
                                transition-all duration-500
                                border border-[#FFB6C1]/10">
                    <item.icon className="text-3xl text-[#FFB6C1] group-hover:text-[#FFDAB9] transition-colors duration-500" />
                  </div>
                </div>
                
                {/* النصوص - مكبرة */}
                <h3 className="text-xl font-medium text-gray-800 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-base leading-relaxed">
                  {item.text}
                </p>
                
                {/* زخرفة عند التحويم */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex gap-1">
                    <LilyIcon className="w-6 h-6 text-[#FFB6C1]" />
                    <LilyIcon className="w-6 h-6 text-[#FFDAB9]" />
                    <LilyIcon className="w-6 h-6 text-[#FFB6C1]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* شريط الثقة - مكبر */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-white/50 rounded-full px-6 py-2">
            <span className="w-2 h-2 bg-[#FFB6C1] rounded-full"></span>
            <p className="text-gray-400 text-sm">أكثر من 10,000 عميلة واثقة في خدماتنا</p>
            <span className="w-2 h-2 bg-[#FFDAB9] rounded-full"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropBar;