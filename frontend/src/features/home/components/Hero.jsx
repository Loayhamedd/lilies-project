import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from "../../../core/components/ui/Button";
import LilyIcon from '../../../core/components/ui/LilyIcon';

const Hero = () => {
  const navigate = useNavigate();
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const highlightRef = useRef(null);
  
  // حالات للعداد
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  
  // حالة لتأثير الكتابة
  const [displayText, setDisplayText] = useState('');
  const fullText = 'لتكوني النسخة الأجمل من نفسك';
  
  useEffect(() => {
    if (imageRef.current && textRef.current && statsRef.current) {
      imageRef.current.classList.add('animate-slideInRight');
      textRef.current.classList.add('animate-slideInLeft');
    }
    
    // تشغيل العداد عند ظهور العنصر
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounter();
          startTypingEffect();
        }
      });
    }, { threshold: 0.5 });
    
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  // دالة تشغيل العداد
  const startCounter = () => {
    // العداد الأول: 500
    let current1 = 0;
    const interval1 = setInterval(() => {
      current1 += 10;
      if (current1 >= 500) {
        setCount1(500);
        clearInterval(interval1);
      } else {
        setCount1(current1);
      }
    }, 20);
    
    // العداد الثاني: 1000
    let current2 = 0;
    const interval2 = setInterval(() => {
      current2 += 20;
      if (current2 >= 1000) {
        setCount2(1000);
        clearInterval(interval2);
      } else {
        setCount2(current2);
      }
    }, 20);
    
    // العداد الثالث: 24/7 (ثابت)
    setCount3('24/7');
  };
  
  // دالة تأثير الكتابة
  const startTypingEffect = () => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
  };

  const scrollToProducts = () => {
    navigate('/products');
  };

  return (
    <section className="relative min-h-[95vh] flex items-center bg-gradient-to-br from-[#FFB6C1]/10 via-white to-[#FFDAB9]/10 overflow">
      {/* خلفية متحركة - أكبر */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#FFB6C1]/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#FFDAB9]/20 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="container mx-auto relative z-10 px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          
          {/* الجانب الأيمن - النصوص - مكبرة */}
          <div ref={textRef} className="flex-1 opacity-0">
            {/* 
              ===== التحكم في إزاحة النصوص =====
              - غيّر قيمة mr-[120px] لتحريك النصوص
              - القيم الأكبر تحرك النصوص لليمين أكثر
            */}
            <div className="max-w-2xl mr-[100px] lg:mr-[120px] text-right">
              {/* العنوان الرئيسي - مكبر */}
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-light text-gray-800 mb-4 leading-tight">
                تجربة فريدة..
              </h1>
              
              {/* العنوان الثانوي - مكبر */}
              <h2 className="text-3xl lg:text-5xl xl:text-6xl font-light text-[#FFB6C1] mb-8 leading-tight">
                لجمالكِ الذي يستحق
              </h2>
              
              {/* النص الوصفي - مكبر */}
              <p className="text-gray-600 text-lg lg:text-xl max-w-xl leading-relaxed">
                في ليليز، نختار لكِ بعناية منتجات العناية بالبشرة والمكياج
              </p>
              
              {/* النص المتحرك - مكبر */}
              <span 
                ref={highlightRef}
                className="block text-[#FFB6C1] font-medium text-3xl lg:text-xl mt-2 min-h-[40px]"
              >
                {displayText}
                <span className="animate-blink">|</span>
              </span>
              
              {/* الزر - أكبر */}
              <div className="mt-6 ml-2">
                <Button 
                  variant="primary" 
                  size="large"
                  onClick={scrollToProducts}
                  className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all group text-lg px-10 py-5"
                  withIcon={true}
                >
                 <span className='text-xl'>تسوقي الآن</span>  
                </Button>
              </div>
            </div>
          </div>
          
          {/* الجانب الأيسر - الصورة - أكبر */}
          <div ref={imageRef} className="flex-1 opacity-0">
            {/* 
              ===== التحكم في إزاحة الصورة =====
              - غيّر قيمة mr-[-30px] لتحريك الصورة
              - القيم السالبة تحرك الصورة لليسار
            */}
            <div className="relative group w-11/12 lg:w-10/12 mx-auto lg:mr-[-6px] lg:ml-0">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-[2rem] opacity-30 group-hover:opacity-50 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                <img 
                  src="/src/assets/home/hero.png"
                  alt="Lilies Products" 
                  className="w-full h-[400px] max-h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFB6C1]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* العناصر الزخرفية - أكبر */}
              <div className="absolute -top-5 -right-5 w-16 h-16 bg-[#FFB6C1] rounded-full filter blur-2xl opacity-50 animate-pulse"></div>
              <div className="absolute -bottom-5 -left-5 w-16 h-16 bg-[#FFDAB9] rounded-full filter blur-2xl opacity-50 animate-pulse animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </div>

      {/* إحصائيات سريعة - أكبر */}
      <div ref={statsRef} className="absolute left-1/2 transform -translate-x-1/2 bottom-[-12px] z-40">
        <div className="flex gap-10 bg-white/90 backdrop-blur-sm px-16 py-2 rounded-full shadow-xl border border-[#FFB6C1]/20">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f78b9b]">{count1}+</div>
            <div className="text-sm text-gray-500">منتج مميز</div>
          </div>
          <div className="w-px h-8 bg-[#FFB6C1]/20 my-auto"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f78b9b]">{count2}+</div>
            <div className="text-sm text-gray-500">عميلة سعيدة</div>
          </div>
          <div className="w-px h-8 bg-[#FFB6C1]/20 my-auto"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f78b9b]">{count3}</div>
            <div className="text-sm text-gray-500">دعم فوري</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;