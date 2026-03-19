import type { StrapiApp } from '@strapi/strapi/admin';
import Logo from './extensions/logo.png'; // تأكد من وجود هذا الملف
import favicon from './extensions/favicon.ico'; // تأكد من وجود هذا الملف

export default {
  config: {
    // تفعيل اللغة العربية
    locales: ['ar'],
    
    // تخصيص صفحة تسجيل الدخول
    auth: {
      logo: Logo,
    },
    
    // تخصيص أيقونة المتصفح
    head: {
      favicon: favicon,
    },
    
    // تخصيص الألوان (هوية LILIES)
    theme: {
      colors: {
        primary100: '#fce4e6',
        primary200: '#f9c9cf',
        primary500: '#f78b9b',
        primary600: '#e07a8a',
        primary700: '#c96979',
        buttonPrimary500: '#f78b9b',
        buttonPrimary600: '#e07a8a',
        buttonPrimary700: '#c96979',
      },
    },
    
    // تخصيص القائمة الجانبية
    menu: {
      logo: Logo,
    },
    
    // إضافة ترجمة عربية مخصصة
    translations: {
      ar: {
        'app.components.LeftMenu.navbrand.title': 'LILIES',
        'app.components.LeftMenu.navbrand.workplace': 'لوحة التحكم',
        'Auth.form.welcome.title': 'مرحباً بك في LILIES',
        'Auth.form.welcome.subtitle': 'تسجيل الدخول لإدارة متجرك',
        'app.components.HomePage.welcome': 'مرحباً بك في لوحة التحكم',
        'app.components.HomePage.welcome.again': 'مرحباً بعودتك',
        'global.dashboard': 'لوحة المعلومات',
        'global.products': 'المنتجات',
        'global.orders': 'الطلبات',
        'global.customers': 'العملاء',
        'global.boxes': 'البوكسات',
        'global.reviews': 'التقييمات',
      },
    },
    
    // تخصيص طول مدة الجلسة
    jwt: {
      expiresIn: '7d',
    },
  },
  
  bootstrap(app: StrapiApp) {
    console.log('✅ تم تهيئة لوحة تحكم LILIES بنجاح');
    
    // يمكنك إضافة حقول مخصصة أو تعديلات أخرى هنا لاحقاً
    // مثلاً: إضافة رابط مخصص للوحة التحكم
    // app.customFields.register(...)
  },
};