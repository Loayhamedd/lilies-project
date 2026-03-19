import api from './axios';

// إنشاء طلب جديد
export const createOrder = async (orderData) => {
  try {
    console.log('📤 إنشاء طلب جديد:', orderData);
    
    const payload = {
      data: {
        items: orderData.data.items || [],
        total: orderData.data.total || 0,
        orderStatus: orderData.data.orderStatus || 'pending',
        paymentStatus: orderData.data.paymentStatus || 'unpaid',
        shippingAddress: orderData.data.shippingAddress || {},
        orderDate: orderData.data.orderDate || new Date().toISOString()
      }
    };

    if (orderData.data.custom_box) {
      payload.data.custom_box = orderData.data.custom_box;
    }

    console.log('📦 Payload النهائي:', JSON.stringify(payload, null, 2));

    const response = await api.post('/orders', payload);
    
    console.log('✅ تم إنشاء الطلب بنجاح:', response.data);
    
    return {
      success: true,
      data: response.data.data
    };
  } catch (error) {
    console.error('❌ خطأ في إنشاء الطلب:', error.response?.data || error);
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل إنشاء الطلب'
    };
  }
};

// جلب طلبات المستخدم الحالي فقط - مع فلترة حسب userId في shippingAddress
export const getMyOrders = async () => {
  try {
    // جلب المستخدم الحالي
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return { success: false, data: [], error: 'المستخدم غير مسجل' };
    }
    
    const user = JSON.parse(userStr);
    console.log('🔍 جلب طلبات المستخدم:', user.id, user.email);
    
    // نجلب كل الطلبات
    const response = await api.get('/orders', {
      params: {
        'populate[0]': 'custom_box',
        'sort': 'createdAt:desc'
      }
    });
    
    // فلترة الطلبات يدوياً - نبحث عن userId في shippingAddress
    const userOrders = response.data.data.filter(order => {
      // التحقق من وجود userId في shippingAddress
      return order.shippingAddress?.userId === user.id;
    });
    
    console.log(`📦 تم جلب ${userOrders.length} طلب للمستخدم ${user.email}`);
    console.log('🆔 معرف المستخدم:', user.id);
    console.log('📊 جميع الطلبات:', response.data.data.length);
    console.log('🔍 الطلبات بعد الفلترة:', userOrders.length);
    
    return {
      success: true,
      data: userOrders || []
    };
  } catch (error) {
    console.error('❌ خطأ في جلب الطلبات:', error);
    return { 
      success: false, 
      data: [],
      error: error.response?.data?.error?.message || 'فشل جلب الطلبات' 
    };
  }
};

// جلب طلب واحد مع التحقق من الملكية
export const getOrder = async (orderId) => {
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return { success: false, data: null, error: 'المستخدم غير مسجل' };
    }
    
    const user = JSON.parse(userStr);
    
    const response = await api.get(`/orders/${orderId}`, {
      params: {
        'populate[0]': 'custom_box'
      }
    });
    
    const order = response.data.data;
    
    // التحقق من أن الطلب يخص هذا المستخدم
    if (order.shippingAddress?.userId !== user.id) {
      console.warn('⚠️ محاولة وصول غير مصرح به لطلب رقم:', orderId);
      return { success: false, data: null, error: 'لا تملك صلاحية عرض هذا الطلب' };
    }
    
    return {
      success: true,
      data: order
    };
  } catch (error) {
    console.error('❌ خطأ في جلب الطلب:', error);
    return { 
      success: false, 
      data: null,
      error: error.response?.data?.error?.message || 'فشل جلب الطلب' 
    };
  }
};

// جلب كل الطلبات (للمسؤول فقط)
export const getAllOrders = async () => {
  try {
    const response = await api.get('/orders', {
      params: {
        'populate[0]': 'custom_box',
        'sort': 'createdAt:desc'
      }
    });
    
    return {
      success: true,
      data: response.data.data || []
    };
  } catch (error) {
    console.error('❌ خطأ في جلب الطلبات:', error);
    return { 
      success: false, 
      data: [],
      error: error.response?.data?.error?.message || 'فشل جلب الطلبات' 
    };
  }
};