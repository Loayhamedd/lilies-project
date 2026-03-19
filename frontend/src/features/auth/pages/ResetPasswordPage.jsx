import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FaLock, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LilyIcon from '../../../core/components/ui/LilyIcon';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code'); // استخراج الرمز من الرابط
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isValidCode, setIsValidCode] = useState(true);

  // التحقق من وجود الرمز
  useEffect(() => {
    if (!code) {
      setIsValidCode(false);
      toast.error('رابط إعادة التعيين غير صالح', {
        position: "top-center",
        autoClose: 3000,
      });
    }
  }, [code]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من تطابق كلمتي السر
    if (password !== confirmPassword) {
      setError('كلمتا السر غير متطابقتين');
      toast.error('كلمتا السر غير متطابقتين', {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }

    // التحقق من طول كلمة السر
    if (password.length < 8) {
      setError('كلمة السر يجب أن تكون 8 أحرف على الأقل');
      toast.error('كلمة السر يجب أن تكون 8 أحرف على الأقل', {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // 🔥 الاتصال الفعلي مع Strapi API
      const response = await fetch('http://localhost:1337/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code,
          password: password,
          passwordConfirmation: confirmPassword
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('تم تغيير كلمة المرور بنجاح!', {
          position: "top-center",
          autoClose: 2000,
        });
        
        // التوجيه إلى صفحة تسجيل الدخول بعد ثانيتين
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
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

  if (!isValidCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/5 to-[#FFDAB9]/5 pt-24 pb-16 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">رابط غير صالح</h2>
            <p className="text-gray-500 mb-6">رابط إعادة تعيين كلمة المرور غير صالح أو منتهي الصلاحية</p>
            <Link
              to="/forgot-password"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg transition-all"
            >
              <span>طلب رابط جديد</span>
              <FaArrowRight size={14} className="rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
                    <FaLock className="text-5xl text-[#f78b9b] mx-auto" />
                  </div>
                </div>
                
                <h1 className="text-3xl font-light text-gray-900 mb-2">
                  إعادة تعيين <span className="font-bold text-[#f78b9b]">كلمة المرور</span>
                </h1>
                
                <p className="text-sm text-gray-500">
                  أدخلي كلمة سر جديدة لحسابك
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    كلمة السر الجديدة
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                      placeholder="أدخلي كلمة السر"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f78b9b]"
                    >
                      {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تأكيد كلمة السر
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={8}
                      className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                      placeholder="أعيدي إدخال كلمة السر"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f78b9b]"
                    >
                      {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                    </button>
                  </div>
                </div>

                {/* عرض الخطأ إن وجد */}
                {error && (
                  <p className="text-red-500 text-xs">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري التغيير...</span>
                    </div>
                  ) : (
                    'تغيير كلمة السر'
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
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ResetPasswordPage;