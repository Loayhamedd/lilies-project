import React from 'react';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const AppDownload = () => {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* عناصر زخرفية ناعمة مثل باقي الأقسام */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#FFB6C1]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#FFDAB9]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-20 left-20 w-64 h-64 border border-[#FFB6C1]/10 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 border border-[#FFDAB9]/10 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          

          <div className="flex-1 text-right order-1 lg:order-1">

            <div className="flex justify-end mb-4">
              <div className="relative">
                <LilyIcon className="w-12 h-12 text-[#FFB6C1]/20" />
                <LilyIcon className="w-6 h-6 text-[#FFB6C1] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-4">
              حملي تطبيق <span className="font-bold bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] bg-clip-text text-transparent">LILIES</span>
            </h2>
            
            <p className="text-gray-500 text-lg mb-6 leading-relaxed">
              تسوقي بكل سهولة أينما كنتِ، واستفيدي من العروض الحصرية 
              لمستخدمي التطبيق
            </p>
            
            {/* مميزات التطبيق */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-start gap-3">
                <div className="w-6 h-6 bg-[#FFB6C1]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#f78b9b] text-xs">✓</span>
                </div>
                <span className="text-gray-600 text-sm">عروض حصرية</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <div className="w-6 h-6 bg-[#FFDAB9]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#f78b9b] text-xs">✓</span>
                </div>
                <span className="text-gray-600 text-sm">إشعارات فورية</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <div className="w-6 h-6 bg-[#FFB6C1]/10 rounded-full flex items-center justify-center">
                  <span className="text-[#f78b9b] text-xs">✓</span>
                </div>
                <span className="text-gray-600 text-sm">توصيات مخصصة</span>
              </div>
            </div>
            
            {/* أزرار التحميل */}
            <div className="flex justify-start gap-4">
              {/* زر Google Play */}
              <a 
                href="#" 
                className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition-all hover:scale-105 shadow-md"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.793 12 3.61 22.186 18.217 12 3.61 1.814z"/>
                </svg>
                <div className="text-right">
                  <div className="text-[10px] opacity-80">GET IT ON</div>
                  <div className="text-sm font-medium">Google Play</div>
                </div>
              </a>
              
              {/* زر App Store */}
              <a 
                href="#" 
                className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition-all hover:scale-105 shadow-md"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-right">
                  <div className="text-[10px] opacity-80">Download on the</div>
                  <div className="text-sm font-medium">App Store</div>
                </div>
              </a>
            </div>
            
            {/* نص إضافي */}
            <p className="text-gray-400 text-xs italic mt-6">
              * التطبيق مجاني ومتاح لجميع مستخدمي iOS و Android
            </p>
          </div>
          
          <div className="flex-1 order-2 lg:order-2">
            <div className="relative">

              <div className="absolute -inset-4 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-[3rem] opacity-30 blur-2xl"></div>
              
              {/* الصورة الرئيسية */}
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl">
                <img 
                  src="/src/assets/home/app1.png"
                  alt="Lilies App" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#FFB6C1] rounded-full filter blur-2xl opacity-40 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-[#FFDAB9] rounded-full filter blur-2xl opacity-40 animate-pulse animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;