import React from 'react';
import { Link } from 'react-router-dom';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { FaLeaf, FaGem, FaHeart, FaStar, FaTruck, FaShieldAlt, FaUndo, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AboutPage = () => {
  // دالة للتمرير إلى أعلى الصفحة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* عنوان الصفحة الرئيسي */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block relative mb-6">
            <LilyIcon className="w-20 h-20 text-[#f78b9b]/20 absolute -top-6 -right-6 animate-pulse" />
            <div className="relative z-10">
              <span className="text-7xl filter drop-shadow-lg">🌸</span>
            </div>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-4">
            من <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">نحن</span>
          </h1>
          
          <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed">
            نروي قصص الجمال ونساعدك على اكتشاف أفضل نسخة من نفسك
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-6"></div>
        </motion.div>

        {/* القصة - قصة LILIES */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 lg:p-12 mb-16 border border-gray-100"
        >
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl lg:text-4xl font-light text-gray-800 mb-4">
                قصتنا <span className="font-bold text-[#f78b9b]">تبدأ</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mb-6"></div>
              <p className="text-gray-600 leading-relaxed mb-4">
                في عام 2020، انطلقت LILIES من حلم بسيط: تقديم تجربة جمال استثنائية تجمع بين الجودة العالية واللمسة الأنثوية الفريدة. 
                بدأت رحلتنا بمجموعة صغيرة من منتجات العناية بالبشرة، وسرعان ما نمت بفضل ثقة عملائنا.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                اليوم، نحن فخورون بتقديم مجموعة واسعة من المنتجات التي تجمع بين الفعالية والجمال. 
                كل منتج نقدمه يتم اختياره بعناية فائقة لضمان أفضل تجربة لعملائنا.
              </p>
              <p className="text-gray-600 leading-relaxed">
                نؤمن بأن كل امرأة تستحق أن تشعر بالجمال والثقة. لهذا نسعى دائماً لتقديم الأفضل، 
                ونعمل على تطوير منتجاتنا باستمرار لتلبية احتياجاتك.
              </p>
            </div>
            
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-3xl blur-2xl opacity-30"></div>
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80" 
                    alt="LILIES Story" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* رسالتنا ورؤيتنا */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 rounded-3xl p-8 border border-[#f78b9b]/20 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-2xl flex items-center justify-center mb-4">
              <FaHeart className="text-white text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">رسالتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              تمكين المرأة من اكتشاف جمالها الطبيعي وتعزيز ثقتها بنفسها من خلال منتجات عناية فاخرة 
              تجمع بين الجودة العالية والتصميم الأنيق.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-[#FFDAB9]/10 to-[#f78b9b]/10 rounded-3xl p-8 border border-[#FFDAB9]/20 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#FFDAB9] to-[#f78b9b] rounded-2xl flex items-center justify-center mb-4">
              <FaStar className="text-white text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">رؤيتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              أن نكون الخيار الأول للمرأة العصرية التي تبحث عن التميز في عالم الجمال، 
              ونصنع معاً مجتمعاً من النساء الواثقات بجمالهن.
            </p>
          </motion.div>
        </div>

        {/* قيمنا */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 lg:p-12 mb-16 border border-gray-100"
        >
          <h2 className="text-3xl lg:text-4xl font-light text-gray-800 text-center mb-12">
            قيمنا <span className="font-bold text-[#f78b9b]">التي نؤمن بها</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center group">
              <div className="w-16 h-16 bg-[#f78b9b]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaGem className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">الجودة</h3>
              <p className="text-sm text-gray-500">نختار أفضل المنتجات لنضمن لك تجربة استثنائية</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-[#f78b9b]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaLeaf className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">الطبيعة</h3>
              <p className="text-sm text-gray-500">نستخدم مكونات طبيعية صديقة للبشرة والبيئة</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-[#f78b9b]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaHeart className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">الاهتمام</h3>
              <p className="text-sm text-gray-500">نهتم بتفاصيلك ونسعد بخدمتك</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-[#f78b9b]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaStar className="text-[#f78b9b] text-2xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">التميز</h3>
              <p className="text-sm text-gray-500">نسعى دائماً لتقديم الأفضل</p>
            </div>
          </div>
        </motion.div>

        {/* خريطة وهمية */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16 relative overflow-hidden rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#f78b9b]" />
              <span className="text-sm font-medium text-gray-700">الرياض، المملكة العربية السعودية</span>
            </div>
          </div>
          
          <div className="relative h-96 bg-gradient-to-br from-[#f78b9b]/20 to-[#FFDAB9]/20 overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-0 w-full h-px bg-[#f78b9b]/20"></div>
              <div className="absolute top-2/4 left-0 w-full h-px bg-[#f78b9b]/20"></div>
              <div className="absolute top-3/4 left-0 w-full h-px bg-[#f78b9b]/20"></div>
              
              <div className="absolute top-1/3 left-1/4 w-16 h-16 border-2 border-[#f78b9b]/30 rounded-full animate-pulse"></div>
              <div className="absolute top-2/3 left-1/2 w-24 h-24 border-2 border-[#FFDAB9]/30 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute bottom-1/4 right-1/4 w-20 h-20 border-2 border-[#f78b9b]/30 rounded-full animate-pulse delay-2000"></div>
              
              <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-[#f78b9b] rounded-full shadow-lg shadow-[#f78b9b]/50"></div>
              <div className="absolute top-2/3 left-1/2 w-3 h-3 bg-[#FFDAB9] rounded-full shadow-lg shadow-[#FFDAB9]/50"></div>
              <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-[#f78b9b] rounded-full shadow-lg shadow-[#f78b9b]/50"></div>
              
              <svg className="absolute inset-0 w-full h-full">
                <line x1="25%" y1="33%" x2="50%" y2="66%" stroke="#f78b9b" strokeWidth="1" strokeDasharray="5,5" opacity="0.3" />
                <line x1="50%" y1="66%" x2="75%" y2="25%" stroke="#FFDAB9" strokeWidth="1" strokeDasharray="5,5" opacity="0.3" />
                <line x1="75%" y1="25%" x2="25%" y2="33%" stroke="#f78b9b" strokeWidth="1" strokeDasharray="5,5" opacity="0.3" />
              </svg>
            </div>
            
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl border border-[#f78b9b]/20">
              <div className="flex items-center gap-2">
                <LilyIcon className="w-5 h-5 text-[#f78b9b]" />
                <span className="text-sm font-medium text-gray-700">LILIES - الرياض</span>
              </div>
            </div>
            
            {/* معلومات إضافية */}
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
              <p className="text-xs text-gray-600 flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#f78b9b] text-xs" />
                <span>حي النرجس، شارع الأمير مشعل</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* إحصائيات سريعة */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-[#f78b9b] mb-2">2020</div>
            <div className="text-xs text-gray-500">عام التأسيس</div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-[#f78b9b] mb-2">50+</div>
            <div className="text-xs text-gray-500">منتج مميز</div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-[#f78b9b] mb-2">10k+</div>
            <div className="text-xs text-gray-500">عميلة سعيدة</div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-[#f78b9b] mb-2">4.9</div>
            <div className="text-xs text-gray-500">تقييم العملاء</div>
          </div>
        </motion.div>

        {/* مزايا التسوق */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-[#f78b9b]/5 to-[#FFDAB9]/5 rounded-3xl p-8 border border-gray-100"
        >
          <h2 className="text-2xl font-light text-gray-800 text-center mb-8">
            لماذا <span className="font-bold text-[#f78b9b]">التسوق معنا</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <FaTruck className="text-[#f78b9b] text-xl mx-auto mb-2" />
              <p className="text-xs text-gray-600">شحن سريع</p>
            </div>
            <div className="text-center">
              <FaShieldAlt className="text-[#f78b9b] text-xl mx-auto mb-2" />
              <p className="text-xs text-gray-600">منتجات أصلية</p>
            </div>
            <div className="text-center">
              <FaUndo className="text-[#f78b9b] text-xl mx-auto mb-2" />
              <p className="text-xs text-gray-600">إرجاع مجاني</p>
            </div>
            <div className="text-center">
              <FaClock className="text-[#f78b9b] text-xl mx-auto mb-2" />
              <p className="text-xs text-gray-600">دعم 24/7</p>
            </div>
          </div>
        </motion.div>

        {/* دعوة للتواصل - مع scrollToTop */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 text-lg mb-6">
            نحن هنا للإجابة على استفساراتك ومساعدتك في اختيار ما يناسبك
          </p>
          <Link
            to="/contact"
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-xl hover:shadow-[#f78b9b]/40 transition-all hover:scale-105"
          >
            <span>تواصلي معنا</span>
            <svg className="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;