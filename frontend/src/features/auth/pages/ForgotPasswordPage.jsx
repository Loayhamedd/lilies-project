import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaArrowRight, FaKey } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      // 🔥 الاتصال الفعلي مع Strapi API - بدون url
      const response = await fetch('http://localhost:1337/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email
          // ❌ تم إزالة url - لا يحتاجه Strapi
        })
      });

      const data = await response.json();

      if (response.ok) {
        // تم الإرسال بنجاح
        setIsSubmitted(true);
        toast.success('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني', {
          position: "top-center",
          autoClose: 3000,
        });
      } else {
        // عرض خطأ من Strapi
        const errorMessage = data.error?.message || 'حدث خطأ. حاول مرة أخرى';
        setError(errorMessage);
        toast.error(errorMessage, {
          position: "top-center",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error('❌ خطأ في الاتصال:', error);
      toast.error('فشل الاتصال بالخادم. تأكد من تشغيل Strapi', {
        position: "top-center",
        autoClose: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ToastContainer rtl={true} theme="colored" />
      
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="container mx-auto px-4">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100">
              
              {/* أيقونة الصفحة */}
              <div className="text-center mb-6">
                <div className="inline-block relative mb-4">
                  <LilyIcon className="w-16 h-16 text-[#f78b9b]/20 absolute -top-4 -right-4 animate-pulse" />
                  <div className="relative z-10">
                    <FaKey className="text-5xl text-[#f78b9b] mx-auto" />
                  </div>
                </div>
                
                <h1 className="text-3xl font-light text-gray-900 mb-2">
                  نسيت <span className="font-bold text-[#f78b9b]">كلمة المرور؟</span>
                </h1>
                
                <p className="text-sm text-gray-500">
                  لا تقلقي، سنرسل لك رابطاً لإعادة تعيين كلمة المرور
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                        placeholder="أدخلي بريدك الإلكتروني"
                      />
                      <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    </div>
                    
                    {/* عرض الخطأ إن وجد */}
                    {error && (
                      <p className="text-red-500 text-xs mt-2">{error}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>جاري الإرسال...</span>
                      </div>
                    ) : (
                      'إرسال رابط إعادة التعيين'
                    )}
                  </button>

                  <div className="text-center">
                    <Link
                      to="/login"
                      className="text-sm text-[#f78b9b] hover:underline inline-flex items-center gap-1"
                    >
                      <span>العودة إلى تسجيل الدخول</span>
                      <FaArrowRight size={12} className="rotate-180" />
                    </Link>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <h3 className="text-xl font-medium text-gray-800 mb-2">تم الإرسال!</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    تم إرسال رابط إعادة تعيين كلمة المرور إلى <br />
                    <span className="font-medium text-[#f78b9b]">{email}</span>
                  </p>
                  <p className="text-xs text-gray-400 mb-4">
                    الرابط صالح لمدة ساعة واحدة فقط
                  </p>
                  
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg transition-all"
                  >
                    <span>العودة إلى تسجيل الدخول</span>
                    <FaArrowRight size={14} className="rotate-180" />
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordPage;