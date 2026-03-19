import api from './axios';

// إنشاء بوكس مخصص جديد
export const createCustomBox = async (boxData) => {
  try {
    console.log('📦 إنشاء بوكس مخصص:', boxData);
    
    if (!boxData.name) {
      return { success: false, error: 'اسم البوكس مطلوب' };
    }
    
    if (!boxData.total && boxData.total !== 0) {
      return { success: false, error: 'السعر الإجمالي مطلوب' };
    }
    
    if (!boxData.items || boxData.items.length === 0) {
      return { success: false, error: 'يجب اختيار منتج واحد على الأقل' };
    }
    
    const payload = {
      data: {
        name: boxData.name,
        items: boxData.items,
        total: boxData.total,
        message: boxData.message || '',
        ribbonColor: boxData.ribbonColor || '',
        packaging: boxData.packaging || 'standard',
        designStatus: 'saved'
      }
    };
    
    console.log('📤 إرسال payload:', JSON.stringify(payload, null, 2));
    
    const response = await api.post('/custom-boxes', payload);
    
    return {
      success: true,
      data: response.data.data,
      id: response.data.data.id
    };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.error?.message || 'فشل إنشاء البوكس المخصص' 
    };
  }
};

export const getCustomBox = async (boxId) => {
  try {
    const response = await api.get(`/custom-boxes/${boxId}`, {
      params: { populate: ['order'] }
    });
    return { success: true, data: response.data.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateCustomBoxStatus = async (boxId, status) => {
  try {
    const validStatus = status === 'ordered' ? 'ordered' : 'saved';
    const response = await api.put(`/custom-boxes/${boxId}`, {
      data: { designStatus: validStatus }
    });
    return { success: true, data: response.data.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};