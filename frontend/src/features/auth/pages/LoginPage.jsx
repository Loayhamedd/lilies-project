import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaArrowRight, FaHome } from 'react-icons/fa';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { useAuth } from '../../../core/context/AuthContext';
import { useAdminAuth } from '../../../core/context/AdminAuthContext';
import loginImage1 from '../../../assets/auth/login1.jpg';
import loginImage2 from '../../../assets/auth/login2.jpg';
import loginImage3 from '../../../assets/auth/login3.jpg';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { adminLogin, isAdminLoggedIn } = useAdminAuth();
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

  // إذا كان الأدمن مسجل الدخول بالفعل، توجه إلى لوحة التحكم
  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate('/admin');
    }
  }, [isAdminLoggedIn, navigate]);

  // تغيير الصورة كل 5 ثواني
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // بيانات نماذج
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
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

  // دالة تسجيل الدخول الذكية
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      // التحقق إذا كان المستخدم هو الأدمن
      if (loginData.email === 'admin@lilies.com' && loginData.password === 'admin123') {
        // تسجيل دخول كأدمن
        adminLogin(loginData.email, loginData.password);
        setIsLoading(false);
        navigate('/admin');
      } else {
        // تسجيل دخول كعميل عادي
        const userData = {
          name: 'مستخدم LILIES',
          email: loginData.email,
          phone: '+966 50 000 0000',
          joinDate: 'مارس 2025'
        };
        login(userData);
        setIsLoading(false);
        navigate('/account');
      }
    }, 1500);
  };

  // نموذج إنشاء حساب (للعملاء فقط)
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      const userData = {
        name: `${registerData.firstName} ${registerData.lastName}`,
        email: registerData.email,
        phone: '+966 50 000 0000',
        joinDate: 'مارس 2025'
      };
      login(userData);
      setIsLoading(false);
      navigate('/account');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f78b9b]/10 to-[#FFDAB9]/10 flex items-center justify-center py-0.9 px-4 sm:px-6 lg:px-8 relative">
      {/* زر العودة للصفحة الرئيسية */}


      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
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
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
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

                {/* تلميح صغير للمستخدم */}
                <p className="text-xs text-center text-gray-400 mt-2">
                  للأدمن: admin@lilies.com | للعملاء: أي بريد آخر
                </p>
              </form>
            ) : (
              // نموذج إنشاء حساب (للعملاء فقط)
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <input
                    type="text"
                    name="firstName"
                    value={registerData.firstName}
                    onChange={handleRegisterChange}
                    required
                    className="w-full md:w-1/2 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="الاسم الأول"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={registerData.lastName}
                    onChange={handleRegisterChange}
                    required
                    className="w-full md:w-1/2 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#f78b9b] focus:border-transparent transition-all"
                    placeholder="الاسم الأخير"
                  />
                </div>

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
                    <Link to="/terms" className="text-[#f78b9b] hover:underline font-medium">الشروط</Link>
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

            {/* الفاصل */}
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-gray-400">أو</span>
              </div>
            </div>

            {/* أزرار التسجيل الاجتماعي */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-700 rounded-xl py-2 text-xs hover:bg-gray-100 transition-colors border border-gray-200">
                <svg className="w-4 h-4" viewBox="0 0 20 20">
                  <path d="M18.171 10.1837C18.171 9.55334 18.1162 8.94805 18.0144 8.36768H10V11.7947H14.5821C14.3795 12.895 13.7604 13.8384 12.8293 14.4697V16.7308H15.6002C17.2065 15.2704 18.171 13.0132 18.171 10.1837Z" fill="#4285F4"/>
                  <path d="M9.99997 18.5C12.3997 18.5 14.4166 17.694 15.6002 16.7308L12.8293 14.4697C12.1813 14.9044 11.3333 15.1653 9.99997 15.1653C7.6883 15.1653 5.7423 13.6414 5.03914 11.5771H2.18408V13.8994C3.3601 16.2214 5.78547 18.5 9.99997 18.5Z" fill="#34A853"/>
                  <path d="M5.03915 11.5771C4.67065 10.5041 4.67065 9.336 5.03915 8.263V5.94067H2.18408C0.971975 8.35133 0.971975 11.4887 2.18408 13.8994L5.03915 11.5771Z" fill="#FBBC04"/>
                  <path d="M9.99997 4.67467C11.4406 4.65067 12.8303 5.212 13.8575 6.186L15.6567 4.38667C14.3367 3.14533 12.5589 2.416 9.99997 2.416C5.78547 2.416 3.3601 4.69467 2.18408 7.01667L5.03914 9.339C5.7423 7.27467 7.6883 5.75067 9.99997 5.75067V4.67467Z" fill="#EA4335"/>
                </svg>
                <span>Google</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-700 rounded-xl py-2 text-xs hover:bg-gray-100 transition-colors border border-gray-200">
                <svg className="w-4 h-4" viewBox="0 0 20 20">
                  <path d="M18 10.0611C18 6.16112 14.9 3.00012 10.95 3.00012C6.6 3.00012 3 6.56112 3 11.0611C3 14.6611 5.4 17.6611 8.7 18.6001V13.4001H7V10.6001H8.7V8.40012C8.7 6.70012 9.9 5.50012 11.45 5.50012C12.2 5.50012 13 5.70012 13 5.70012V7.40012H12.1C11.2 7.40012 10.9 8.10012 10.9 8.80012V10.6001H12.9L12.5 13.4001H10.9V18.6001C13.0355 18.0358 14.9022 16.7058 16.1502 14.8698C17.3983 13.0339 17.9417 10.814 17.95 8.60012C17.95 8.50012 18 8.40012 18 10.0611Z" fill="#1877F2"/>
                </svg>
                <span>Facebook</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;