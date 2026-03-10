import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LilyIcon from '../../../core/components/ui/LilyIcon';
import { FaWhatsapp, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // محاكاة إرسال النموذج
    setTimeout(() => {
      toast.success('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', {
        position: "bottom-center",
        autoClose: 3000,
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <>
      <ToastContainer rtl={true} theme="colored" />
      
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
                <span className="text-7xl filter drop-shadow-lg">📬</span>
              </div>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-4">
              تواصل <span className="font-bold bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] bg-clip-text text-transparent">معنا</span>
            </h1>
            
            <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed">
              نحن هنا للإجابة على استفساراتك ومساعدتك في اختيار ما يناسبك
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-full mx-auto mt-6"></div>
          </motion.div>

          {/* قسم التواصل - بطاقات الاتصال */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.a
              href="https://wa.me/your-number"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaWhatsapp className="text-[#25D366] text-3xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-1">واتساب</h3>
              <p className="text-sm text-gray-500">+966 50 123 4567</p>
              <p className="text-xs text-[#25D366] mt-2">تواصل فوري</p>
            </motion.a>

            <motion.a
              href="https://instagram.com/lilies.store"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-[#E4405F]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaInstagram className="text-[#E4405F] text-3xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-1">إنستغرام</h3>
              <p className="text-sm text-gray-500">@lilies.store</p>
              <p className="text-xs text-[#E4405F] mt-2">تابعينا</p>
            </motion.a>

            <motion.a
              href="mailto:info@lilies.com"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-[#f78b9b]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaEnvelope className="text-[#f78b9b] text-3xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-1">البريد الإلكتروني</h3>
              <p className="text-sm text-gray-500">info@lilies.com</p>
              <p className="text-xs text-[#f78b9b] mt-2">24 ساعة</p>
            </motion.a>

            <motion.a
              href="tel:+966501234567"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-[#FFDAB9]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaPhone className="text-[#FFDAB9] text-3xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-1">الهاتف</h3>
              <p className="text-sm text-gray-500">+966 50 123 4567</p>
              <p className="text-xs text-[#FFDAB9] mt-2">9ص - 9م</p>
            </motion.a>
          </div>

          {/* الخريطة والمعلومات */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* معلومات العنوان وساعات العمل */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="lg:col-span-1 bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
            >
              <h3 className="text-2xl font-light text-gray-800 mb-6">
                معلومات <span className="font-bold text-[#f78b9b]">الاتصال</span>
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#f78b9b]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-[#f78b9b]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-1">العنوان</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      الرياض، حي النرجس<br />
                      شارع الأمير مشعل، برج LILIES
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#f78b9b]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaClock className="text-[#f78b9b]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-1">ساعات العمل</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      السبت - الخميس: 9:00 ص - 9:00 م<br />
                      الجمعة: مغلق
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#f78b9b]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-[#f78b9b]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-1">الدعم السريع</h4>
                    <p className="text-sm text-gray-500">support@lilies.com</p>
                  </div>
                </div>
              </div>

              {/* شعار الثقة */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center">
                  ✦ فريقنا متواجد للإجابة على استفساراتك ✦
                </p>
              </div>
            </motion.div>

            {/* نموذج الاتصال */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
            >
              <h3 className="text-2xl font-light text-gray-800 mb-6">
                أرسلي لنا <span className="font-bold text-[#f78b9b]">رسالة</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                      placeholder="أدخلي اسمك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                      placeholder="أدخلي بريدك"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رقم الجوال
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all"
                    placeholder="أدخلي رقم جوالك (اختياري)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الرسالة
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b] focus:ring-1 focus:ring-[#f78b9b] transition-all resize-none"
                    placeholder="اكتبي رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#f78b9b]/30 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>جاري الإرسال...</span>
                    </>
                  ) : (
                    <>
                      <span>إرسال الرسالة</span>
                      <FaPaperPlane size={16} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* خريطة الموقع (مكان للخريطة) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 border border-gray-100 h-64 flex items-center justify-center"
          >
            <div className="text-center">
              <LilyIcon className="w-12 h-12 text-[#f78b9b]/30 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">خريطة الموقع - الرياض، المملكة العربية السعودية</p>
              <p className="text-xs text-gray-300 mt-1">📍 حي النرجس، شارع الأمير مشعل</p>
            </div>
          </motion.div>

          {/* شريط الثقة */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 text-sm inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-[#f78b9b] rounded-full"></span>
              نسعد بخدمتك على مدار الساعة
              <span className="w-1.5 h-1.5 bg-[#FFDAB9] rounded-full"></span>
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;