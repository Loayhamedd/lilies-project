import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn, MdPayment } from "react-icons/md";
import { BsShieldCheck, BsTruck, BsArrowLeft } from "react-icons/bs";
import LilyIcon from "../ui/LilyIcon";

const Footer = () => {
  const currentYear = 2026; // تم تثبيت السنة على 2026 حسب الطلب
  const whatsappNumber = "963984887615";

  return (
    <footer className="bg-white pt-16 pb-8 relative overflow-hidden">
      {/* خلفية زخرفية */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FFB6C1]/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#FFDAB9]/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* القسم الرئيسي - 4 أعمدة */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {" "}
          {/* تقليل الـ margin-bottom من mb-12 إلى mb-8 */}
          {/* العمود الأول - معلومات الموقع */}
          <div className="text-right">
            <div className="flex items-center justify-center gap-2 mb-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-10 h-10 bg-gradient-to-br from-[#f78b9b] to-[#FFDAB9] rounded-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-all">
                  <span className="text-white font-bold text-xl">L</span>
                </div>
              </div>
              <span className="text-2xl font-light tracking-wide text-gray-800">
                LILIES
              </span>
            </div>

            <p className="text-gray-500 text-base leading-relaxed mb-5">
              علامة تجارية سورية متخصصة في منتجات العناية بالبشرة والمكياج، تجمع
              بين الجودة العالية واللمسة الأنثوية الفريدة.
            </p>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#FFB6C1]/10 rounded-xl flex items-center justify-center hover:bg-[#FFB6C1]/20 transition-all">
                <LilyIcon className="w-6 h-6 text-[#FFB6C1]" />
              </div>
              <div className="w-11 h-11 bg-[#FFDAB9]/10 rounded-xl flex items-center justify-center hover:bg-[#FFDAB9]/20 transition-all">
                <LilyIcon className="w-6 h-6 text-[#FFDAB9]" />
              </div>
            </div>
          </div>
          {/* العمود الثاني - روابط سريعة */}
          <div className="text-right">
            <h4 className="text-lg font-medium text-gray-800 mb-4">
              روابط سريعة
            </h4>
            <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mb-5"></div>

            <ul className="space-y-3">
              {[
                { to: "/", label: "الرئيسية" },
                { to: "/products", label: "المنتجات" },
                { to: "/boxes", label: "البوكسات الجاهزة" },
                { to: "/about", label: "عن ليليز" },
                { to: "/contact", label: "اتصل بنا" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-500 hover:text-[#FFB6C1] transition-colors text-base flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#FFB6C1] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* العمود الثالث - معلومات التواصل */}
          <div className="text-right">
            <h4 className="text-lg font-medium text-gray-800 mb-4">
              تواصلي معنا
            </h4>
            <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mb-5"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-500 group">
                <div className="w-9 h-9 bg-[#FFB6C1]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFB6C1]/20 transition-all">
                  <MdEmail className="text-[#FFB6C1] text-base" />
                </div>
                <span className="text-base">info@lilies.com</span>
              </div>

<a 
  href="tel:+963984887615" 
  className="block hover:no-underline group"
>
  <div className="flex items-center gap-3 text-gray-500 group-hover:text-[#f78b9b] transition-colors">
    <div className="w-9 h-9 bg-[#FFDAB9]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFDAB9]/20 transition-all">
      <MdPhone className="text-[#FFDAB9] text-base group-hover:scale-110 transition-transform" />
    </div>
    <span className="text-base">0984-887-615</span>
  </div>
</a>

              <div className="flex items-center gap-3 text-gray-500 group">
                <div className="w-9 h-9 bg-[#FFB6C1]/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFB6C1]/20 transition-all">
                  <MdLocationOn className="text-[#FFB6C1] text-base" />
                </div>
                <span className="text-base">سوريا,حمص</span>
              </div>
            </div>
          </div>
          {/* العمود الرابع - مميزاتنا */}
          <div className="text-right">
            <h4 className="text-lg font-medium text-gray-800 mb-4">مميزاتنا</h4>
            <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mb-5"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center">
                  <BsShieldCheck className="text-green-500 text-base" />
                </div>
                <div>
                  <p className="text-base font-medium text-gray-700">
                    منتجات أصلية 100%
                  </p>
                  <p className="text-sm text-gray-400">ضمان الجودة</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                  <BsTruck className="text-blue-500 text-base" />
                </div>
                <div>
                  <p className="text-base font-medium text-gray-700">
                    شحن سريع
                  </p>
                  <p className="text-sm text-gray-400">لجميع المدن</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-50 rounded-lg flex items-center justify-center">
                  <MdPayment className="text-purple-500 text-base" />
                </div>
                <div>
                  <p className="text-base font-medium text-gray-700">دفع آمن</p>
                  <p className="text-sm text-gray-400">عند الاستلام</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* خط فاصل مع أيقونات التواصل */}
        <div className="relative my-6">
          {" "}
          {/* تقليل المسافة من my-8 إلى my-6 */}
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-white px-6 flex items-center gap-4">
              <a
                href="https://www.instagram.com/lile._.es/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-[#FFB6C1]/10 rounded-xl flex items-center justify-center text-[#E4405F] hover:bg-[#FFB6C1] hover:text-white transition-all hover:scale-110"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-[#FFDAB9]/10 rounded-xl flex items-center justify-center text-[#25D366] hover:bg-[#FFDAB9] hover:text-white transition-all hover:scale-110"
              >
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* القسم السفلي - مع معلومات منسقة */}
        <div className="flex flex-col items-center gap-3 pt-4 border-t border-gray-100">
          {" "}
          {/* تغيير إلى flex-col و items-center */}
          {/* شعارات الثقة - في المنتصف */}
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-1">
              <span className="text-green-500 text-base">✓</span>
              <span className="text-gray-500 text-sm">الدفع عند الاستلام</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-green-500 text-base">✓</span>
              <span className="text-gray-500 text-sm">منتجات أصلية</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-green-500 text-base">✓</span>
              <span className="text-gray-500 text-sm">شحن سريع</span>
            </div>
          </div>
          {/* الحقوق - تحتها مباشرة */}
          <p className="text-gray-400 text-sm">
            © 2026 LILIES. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
