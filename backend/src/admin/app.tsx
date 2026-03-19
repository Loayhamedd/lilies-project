import type { StrapiApp } from '@strapi/strapi/admin';
import Logo from './extensions/logo.png';

export default {
  config: {
    // اللغة العربية
    locales: ['ar'],
    
    // الشعار (يعمل ✅)
    auth: {
      logo: Logo,
    },
    menu: {
      logo: Logo,
    },
    
    // الألوان (سنعيدها الآن)
    theme: {
      light: {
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
      dark: {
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
    },
    
    // الترجمات العربية
    translations: {
      ar: {
        'app.components.LeftMenu.navbrand.title': 'LILIES',
        'app.components.LeftMenu.navbrand.workplace': 'لوحة التحكم',
        'Auth.form.welcome.title': 'مرحباً بك في LILIES',
        'Auth.form.welcome.subtitle': 'سجلي الدخول لإدارة متجرك',
      },
    },
  },
  
  bootstrap(app: StrapiApp) {
    console.log('✅ لوحة تحكم LILIES جاهزة مع الشعار والألوان');
  },
};