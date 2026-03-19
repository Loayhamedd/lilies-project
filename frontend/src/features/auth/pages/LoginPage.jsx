import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaArrowRight, FaHome } from 'react-icons/fa';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useAuth } from '../../../core/context/AuthContext';
import { login as apiLogin, register as apiRegister, logout as apiLogout } from '../../../core/api/auth';
import loginImage1 from '../../../assets/auth/login1.jpg';
import loginImage2 from '../../../assets/auth/login2.jpg';
import loginImage3 from '../../../assets/auth/login3.jpg';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login: contextLogin } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // صور متعددة للتغيير
  const images = [
    loginImage1 || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80',
    loginImage2 || 'https://images.unsplash.com/photo-1570179539642-a0cd9eea5d9b?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80',
    loginImage3 || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80',
  ];

  // تغيير الصورة كل 5 ثواني
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // بيانات نماذج
  const [loginData, setLoginData] = useState({
    identifier: '',
    password: '',
    rememberMe: false
  });

  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  // معالجة التغيير
  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData({
      ...loginData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData({
      ...registerData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // دالة تسجيل الدخول - نسخة محسنة
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    
    if (!loginData.identifier || !loginData.password) {
      alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    setIsLoading(true);
    
    try {
      // قبل تسجيل الدخول، نتأكد من مسح أي بيانات سابقة
      localStorage.removeItem('cart');
      
      const result = await apiLogin(loginData.identifier, loginData.password);
      
      if (result.success) {
        contextLogin(result.user);
        
        // التحقق إذا كان المستخدم أدمن
        const isAdmin = result.user.role?.name === 'Admin' || 
                       result.user.role === 'admin' ||
                       result.user.email === 'admin@lilies.com';
        
        if (isAdmin) {
          navigate('/admin');
        } else {
          navigate('/account');
        }
      } else {
        alert(result.error || 'فشل تسجيل الدخول');
      }
    } catch (error) {
      alert('حدث خطأ في الاتصال بالخادم');
    } finally {
      setIsLoading(false);
    }
  };

  // نموذج إنشاء حساب - نسخة محسنة
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من تطابق كلمة المرور
    if (registerData.password !== registerData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    // التحقق من الموافقة على الشروط
    if (!registerData.agreeTerms) {
      alert('يجب الموافقة على الشروط والأحكام');
      return;
    }
    
    setIsLoading(true);
    
    try {
      console.log('📝 محاولة التسجيل:', {
        username: registerData.username,
        email: registerData.email
      });
      
      // مسح أي بيانات سابقة قبل التسجيل
      localStorage.removeItem('cart');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      const result = await apiRegister(
        registerData.username,
        registerData.email,
        registerData.password
      );
      
      console.log('📥 نتيجة التسجيل:', result);
      
      if (result.success) {
        // تسجيل الدخول تلقائياً بعد التسجيل الناجح
        contextLogin(result.user);
        
        // رسالة نجاح
        alert('✅ تم إنشاء الحساب بنجاح! مرحباً بك في LILIES');
        
        // التوجيه إلى صفحة الحساب
        navigate('/account');
      } else {
        // تحسين رسائل الخطأ
        if (result.error && result.error.includes('already taken')) {
          alert('❌ البريد الإلكتروني أو اسم المستخدم مستخدم بالفعل');
        } else if (result.error && result.error.includes('password')) {
          alert('❌ كلمة المرور يجب أن تكون 8 أحرف على الأقل');
        } else {
          alert(result.error || '❌ فشل إنشاء الحساب');
        }
      }
    } catch (error) {
      console.error('❌ خطأ في التسجيل:', error);
      alert('حدث خطأ في الاتصال بالخادم');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 flex items-center justify-center py-0.9 px-8 sm:px-6 lg:px-8 relative">
      {/* زر العودة للصفحة الرئيسية */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-50">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl text-sm text-gray-700 hover:text-[#f78b9b] shadow-lg hover:shadow-xl transition-all group border border-gray-100"
        >
          <FaHome size={18} className="text-[#f78b9b] group-hover:scale-110 transition-transform" />
          <span className="font-medium">العودة للرئيسية</span>
          <FaArrowRight size={14} className="group-hover:-translate-x-1 transition-transform mr-1" />
        </Link>
      </div>

      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
        
        {/* القسم الأيسر - الصور المتحركة */}
        <div className="w-full md:w-1/2 relative bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] min-h-[350px] md:min-h-[550px] overflow-hidden">
          
          {/* شعار الموقع */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
            <span className="text-white text-2xl font-light tracking-wide">LILIES</span>
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
          </div>

          {/* الصور المتحركة */}
          <div className="absolute inset-0">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Beauty ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                  currentImage === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#f78b9b]/80 via-[#f78b9b]/40 to-transparent"></div>
          </div>

          {/* مؤشرات الصور */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImage === index 
                    ? 'w-6 bg-white' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* النص الترحيبي */}
          <div className="absolute bottom-12 right-12 text-white z-20 max-w-md">
            <h2 className="text-3xl md:text-4xl font-light mb-2">
              {isLogin ? 'مرحباً بعودتك' : 'انضمي إلينا'}
            </h2>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              {isLogin ? 'إلى LILIES' : 'في LILIES'}
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-sm">
              {isLogin 
                ? 'سجلي الدخول للوصول إلى حسابك ومتابعة تسوقك'
                : 'أنشئي حساباً جديداً واستفيدي من العروض الحصرية'}
            </p>
          </div>
        </div>

        {/* القسم الأيمن - النماذج */}
        <div className="w-full md:w-1/2 p-6 md:p-8 bg-white">
          <div className="max-w-sm mx-auto">
            
            {/* عنوان الصفحة */}
            <div className="text-center mb-6">
              <LilyIcon className="w-10 h-10 text-[#f78b9b] mx-auto mb-2" />
              <h1 className="text-2xl md:text-3xl font-light text-gray-900 mb-1">
                {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}
              </h1>
              <p className="text-sm text-gray-500">
                {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#f78b9b] font-medium hover:underline mr-1"
                >
                  {isLogin ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
                </button>
              </p>
            </div>

            {/* نموذج تسجيل الدخول */}
            {isLogin ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="identifier"
                    value={loginData.identifier}
                    onChange={handleLoginChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="البريد الإلكتروني أو اسم المستخدم"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.00333 5.884L10 9.882L17.9967 5.884C17.9357 4.833 17.0657 4 16 4H4C2.93433 4 2.06433 4.833 2.00333 5.884ZM18 8.118L10 12.118L2 8.118V14C2 15.103 2.897 16 4 16H16C17.103 16 18 15.103 18 14V8.118Z"/>
                  </svg>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="كلمة المرور"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2C6.134 2 3 5.134 3 9v2c0 3.866 3.134 7 7 7s7-3.134 7-7V9c0-3.866-3.134-7-7-7zm0 12c-1.656 0-3-1.344-3-3s1.344-3 3-3 3 1.344 3 3-1.344 3-3 3z"/>
                  </svg>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f78b9b] transition-colors"
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={loginData.rememberMe}
                      onChange={handleLoginChange}
                      className="w-3.5 h-3.5 rounded border-gray-300 text-[#f78b9b] focus:ring-[#f78b9b]"
                    />
                    <span className="text-xs text-gray-600">تذكرني</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#f78b9b] hover:underline"
                  >
                    نسيت كلمة المرور؟
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl py-2.5 text-sm font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري...</span>
                    </div>
                  ) : (
                    'تسجيل الدخول'
                  )}
                </button>
              </form>
            ) : (
              // نموذج إنشاء حساب
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <input
                  type="text"
                  name="username"
                  value={registerData.username}
                  onChange={handleRegisterChange}
                  required
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                  placeholder="اسم المستخدم"
                />

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="البريد الإلكتروني"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.00333 5.884L10 9.882L17.9967 5.884C17.9357 4.833 17.0657 4 16 4H4C2.93433 4 2.06433 4.833 2.00333 5.884ZM18 8.118L10 12.118L2 8.118V14C2 15.103 2.897 16 4 16H16C17.103 16 18 15.103 18 14V8.118Z"/>
                  </svg>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="كلمة المرور"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2C6.134 2 3 5.134 3 9v2c0 3.866 3.134 7 7 7s7-3.134 7-7V9c0-3.866-3.134-7-7-7zm0 12c-1.656 0-3-1.344-3-3s1.344-3 3-3 3 1.344 3 3-1.344 3-3 3z"/>
                  </svg>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f78b9b] transition-colors"
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="تأكيد كلمة المرور"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2C6.134 2 3 5.134 3 9v2c0 3.866 3.134 7 7 7s7-3.134 7-7V9c0-3.866-3.134-7-7-7zm0 12c-1.656 0-3-1.344-3-3s1.344-3 3-3 3 1.344 3 3-1.344 3-3 3z"/>
                  </svg>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f78b9b] transition-colors"
                  >
                    {showConfirmPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={registerData.agreeTerms}
                    onChange={handleRegisterChange}
                    required
                    className="w-3.5 h-3.5 rounded border-gray-300 text-[#f78b9b] focus:ring-[#f78b9b]"
                  />
                  <span className="text-xs text-gray-600">
                    أوافق على{' '}
                    <Link to="/terms" className="text-[#f78b9b] hover:underline font-medium">الشروط والأحكام</Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl py-2.5 text-sm font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري...</span>
                    </div>
                  ) : (
                    'إنشاء حساب'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;