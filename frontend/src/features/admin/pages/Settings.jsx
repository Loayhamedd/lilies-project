import { useState } from 'react';
import {
  FaSave, FaStore, FaPalette, FaTruck, FaCreditCard,
  FaLanguage, FaGlobe, FaBell, FaLock, FaEnvelope,
  FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram,
  FaTwitter, FaWhatsapp, FaImage, FaDollarSign
} from 'react-icons/fa';
import { settings } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState(settings);

  const tabs = [
    { id: 'general', name: 'عام', icon: FaStore },
    { id: 'appearance', name: 'المظهر', icon: FaPalette },
    { id: 'shipping', name: 'الشحن', icon: FaTruck },
    { id: 'payment', name: 'الدفع', icon: FaCreditCard },
    { id: 'social', name: 'التواصل', icon: FaGlobe },
    { id: 'notifications', name: 'الإشعارات', icon: FaBell },
    { id: 'security', name: 'الأمان', icon: FaLock }
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success('تم حفظ الإعدادات بنجاح');
    }, 1500);
  };

  const handleChange = (section, field, value) => {
    if (section) {
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [field]: value
        }
      });
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            إعدادات <span className="font-bold text-[#f78b9b]">الموقع</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            تحكم في إعدادات الموقع والمظهر والتواصل
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
        >
          {isSaving ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>جاري الحفظ...</span>
            </>
          ) : (
            <>
              <FaSave size={16} />
              <span>حفظ الإعدادات</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-[#f78b9b] text-[#f78b9b]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={16} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">معلومات الموقع</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اسم الموقع
                  </label>
                  <input
                    type="text"
                    value={formData.siteName}
                    onChange={(e) => handleChange(null, 'siteName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    value={formData.siteEmail}
                    onChange={(e) => handleChange(null, 'siteEmail', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="text"
                    value={formData.sitePhone}
                    onChange={(e) => handleChange(null, 'sitePhone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    العنوان
                  </label>
                  <input
                    type="text"
                    value={formData.siteAddress}
                    onChange={(e) => handleChange(null, 'siteAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>
              </div>

              <h3 className="text-lg font-medium text-gray-800 mb-4 mt-8">العملة واللغة</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    العملة
                  </label>
                  <select
                    value={formData.currency}
                    onChange={(e) => handleChange(null, 'currency', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  >
                    <option value="USD">دولار أمريكي ($)</option>
                    <option value="SAR">ريال سعودي (ر.س)</option>
                    <option value="EUR">يورو (€)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    اللغة
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => handleChange(null, 'language', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  >
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    المنطقة الزمنية
                  </label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => handleChange(null, 'timezone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  >
                    <option value="Asia/Riyadh">الرياض</option>
                    <option value="Asia/Dubai">دبي</option>
                    <option value="Asia/Kuwait">الكويت</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">إعدادات الشحن</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تكلفة الشحن ($)
                  </label>
                  <input
                    type="number"
                    value={formData.shippingCost}
                    onChange={(e) => handleChange(null, 'shippingCost', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الشحن المجاني للطلبات فوق ($)
                  </label>
                  <input
                    type="number"
                    value={formData.freeShippingThreshold}
                    onChange={(e) => handleChange(null, 'freeShippingThreshold', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">طرق الدفع</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaCreditCard className="text-[#f78b9b]" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">الدفع عند الاستلام</p>
                      <p className="text-xs text-gray-400">COD</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.paymentMethods.cod}
                      onChange={(e) => handleChange('paymentMethods', 'cod', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#f78b9b]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaCreditCard className="text-[#f78b9b]" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Stripe</p>
                      <p className="text-xs text-gray-400">بطاقات ائتمان</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.paymentMethods.stripe}
                      onChange={(e) => handleChange('paymentMethods', 'stripe', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#f78b9b]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaCreditCard className="text-[#f78b9b]" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">PayPal</p>
                      <p className="text-xs text-gray-400">محفظة إلكترونية</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.paymentMethods.paypal}
                      onChange={(e) => handleChange('paymentMethods', 'paypal', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#f78b9b]"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">روابط التواصل الاجتماعي</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FaFacebook className="text-[#1877F2]" />
                    فيسبوك
                  </label>
                  <input
                    type="url"
                    value={formData.socialMedia.facebook}
                    onChange={(e) => handleChange('socialMedia', 'facebook', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FaInstagram className="text-[#E4405F]" />
                    إنستغرام
                  </label>
                  <input
                    type="url"
                    value={formData.socialMedia.instagram}
                    onChange={(e) => handleChange('socialMedia', 'instagram', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FaTwitter className="text-[#1DA1F2]" />
                    تويتر
                  </label>
                  <input
                    type="url"
                    value={formData.socialMedia.twitter}
                    onChange={(e) => handleChange('socialMedia', 'twitter', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FaWhatsapp className="text-[#25D366]" />
                    واتساب
                  </label>
                  <input
                    type="url"
                    value={formData.socialMedia.whatsapp}
                    onChange={(e) => handleChange('socialMedia', 'whatsapp', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">شعار الموقع</h3>
              
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center">
                <FaImage className="text-4xl text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500 mb-2">اسحب وأفلت الصورة هنا أو</p>
                <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors text-sm">
                  اختر صورة
                </button>
                <p className="text-xs text-gray-400 mt-2">أفضل مقاس: 200x200 بكسل</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;