// إدارة المصادقة - تسجيل الدخول، التسجيل، الخروج
import api from './axios';

// تسجيل الدخول
export const login = async (identifier, password) => {
  try {
    const { data } = await api.post('/auth/local', {
      identifier,
      password,
    });
    
    if (data.jwt) {
      localStorage.setItem('token', data.jwt);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return {
      success: true,
      user: data.user,
      jwt: data.jwt
    };
  } catch (error) {
    console.error('❌ خطأ في تسجيل الدخول:', error.response?.data);
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل تسجيل الدخول'
    };
  }
};

// تسجيل مستخدم جديد
export const register = async (username, email, password) => {
  try {
    console.log('📤 إرسال طلب تسجيل:', { username, email });
    
    const { data } = await api.post('/auth/local/register', {
      username,
      email,
      password,
    });
    
    console.log('📥 استجابة التسجيل:', data);
    
    if (data.jwt) {
      localStorage.setItem('token', data.jwt);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return {
      success: true,
      user: data.user,
      jwt: data.jwt
    };
  } catch (error) {
    console.error('❌ خطأ في التسجيل:', error.response?.data);
    
    let errorMessage = 'فشل التسجيل';
    
    if (error.response?.data?.error?.message) {
      errorMessage = error.response.data.error.message;
      
      if (errorMessage.includes('Email')) {
        errorMessage = 'البريد الإلكتروني مستخدم بالفعل';
      } else if (errorMessage.includes('Username')) {
        errorMessage = 'اسم المستخدم مستخدم بالفعل';
      } else if (errorMessage.includes('password')) {
        errorMessage = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
      }
    }
    
    return {
      success: false,
      error: errorMessage
    };
  }
};

// تسجيل الخروج - نسخة محسنة تمسح كل البيانات
export const logout = () => {
  // مسح كل البيانات المرتبطة بالمستخدم السابق
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('user_data'); // إذا كان مستخدماً في AuthContext
  localStorage.removeItem('cart'); // مسح سلة المشتريات
  localStorage.removeItem('wishlist'); // مسح المفضلة
  
  // مسح أي بيانات أخرى ممكن تكون مخزنة
  sessionStorage.clear(); // اختياري
  
  console.log('🚪 تم تسجيل الخروج ومسح جميع البيانات');
  
  return { success: true };
};

// جلب بيانات المستخدم الحالي
export const getCurrentUser = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    const { data } = await api.get('/users/me?populate=*');
    return data;
  } catch (error) {
    console.error('Error fetching current user:', error);
    return null;
  }
};

// تحديث بيانات المستخدم
export const updateUser = async (userId, userData) => {
  try {
    const { data } = await api.put(`/users/${userId}`, userData);
    
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    localStorage.setItem('user', JSON.stringify({ ...currentUser, ...data }));
    
    return { success: true, user: data };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل تحديث البيانات'
    };
  }
};

// تغيير كلمة المرور
export const changePassword = async (currentPassword, newPassword) => {
  try {
    const { data } = await api.post('/auth/change-password', {
      currentPassword,
      password: newPassword,
      passwordConfirmation: newPassword,
    });
    
    if (data.jwt) {
      localStorage.setItem('token', data.jwt);
    }
    
    return { success: true, user: data.user };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل تغيير كلمة المرور'
    };
  }
};