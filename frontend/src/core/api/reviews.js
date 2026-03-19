import api from './axios';

// إضافة تقييم جديد - بدون أي user
// إضافة تقييم جديد - بدون أي تعقيدات
export const addReview = async (reviewData) => {
  try {
    // جلب المستخدم الحالي (للتأكد من تسجيل الدخول فقط)
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return { success: false, error: 'المستخدم غير مسجل' };
    }
    
    // إرسال البيانات الأساسية فقط
    const { data } = await api.post('/reviews', {
      data: {
        rating: reviewData.rating,
        comment: reviewData.comment,
        product: reviewData.product,
        likes: 0,
        verified: false
      }
    });
    
    return {
      success: true,
      data: data.data
    };
  } catch (error) {
    console.error('Error adding review:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل إضافة التقييم'
    };
  }
};

// تصدير الدالة باسم createReview للتوافق
export const createReview = addReview;

// إعجاب بتقييم
export const likeReview = async (reviewId) => {
  try {
    const getResponse = await api.get(`/reviews/${reviewId}`);
    const currentLikes = getResponse.data.data?.likes || 0;
    
    const { data } = await api.put(`/reviews/${reviewId}`, {
      data: {
        likes: currentLikes + 1
      }
    });
    
    return {
      success: true,
      data: data.data
    };
  } catch (error) {
    console.error('Error liking review:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل إعجاب التقييم'
    };
  }
};

// جلب تقييمات منتج معين - بدون populate معقد
// جلب تقييمات منتج معين - بدون أي populate معقد
export const getProductReviews = async (productId) => {
  try {
    // إزالة كل الـ populate التي تسبب مشاكل
    const { data } = await api.get(`/reviews?filters[product][id][$eq]=${productId}&sort=createdAt:desc`);
    return {
      success: true,
      data: data.data || []
    };
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return {
      success: false,
      data: [],
      error: error.response?.data?.error?.message || 'فشل جلب التقييمات'
    };
  }
};

// جلب تقييمات المستخدم الحالي - بدون فلترة (كل التقييمات)
export const getUserReviews = async () => {
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return { success: false, data: [], error: 'المستخدم غير مسجل' };
    }
    
    const { data } = await api.get('/reviews', {
      params: {
        'populate[0]': 'product',
        'sort': 'createdAt:desc'
      }
    });
    
    return {
      success: true,
      data: data.data || []
    };
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return {
      success: false,
      data: [],
      error: error.response?.data?.error?.message || 'فشل جلب تقييمات المستخدم'
    };
  }
};

// تحديث تقييم
export const updateReview = async (reviewId, reviewData) => {
  try {
    const { data } = await api.put(`/reviews/${reviewId}`, {
      data: reviewData
    });
    
    return {
      success: true,
      data: data.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل تحديث التقييم'
    };
  }
};

// حذف تقييم
export const deleteReview = async (reviewId) => {
  try {
    await api.delete(`/reviews/${reviewId}`);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل حذف التقييم'
    };
  }
};