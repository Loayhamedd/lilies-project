// إدارة الفئات
import api from './axios';

const formatCategory = (item) => {
  let imageUrl = '';
  if (item.image?.url) {
    imageUrl = `http://localhost:1337${item.image.url}`;
  } else if (item.image?.data?.attributes?.url) {
    imageUrl = `http://localhost:1337${item.image.data.attributes.url}`;
  }

  return {
    id: item.id,
    documentId: item.documentId,
    name: item.name || '',
    arabicName: item.arabicName || item.name,
    description: item.description || '',
    image: imageUrl,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

// جلب جميع الفئات
export const getCategories = async () => {
  try {
    const { data } = await api.get('/categories', {
      params: {
        populate: { image: { fields: ['url'] } },
        sort: ['name:asc']
      }
    });
    
    return {
      data: data.data.map(formatCategory),
      meta: data.meta,
      success: true
    };
  } catch (error) {
    console.error('Error fetching categories:', error);
    return {
      data: [],
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب الفئات'
    };
  }
};

// جلب فئة واحدة
export const getCategory = async (id) => {
  try {
    const { data } = await api.get(`/categories/${id}`, {
      params: {
        populate: { image: { fields: ['url'] } }
      }
    });
    
    return {
      data: formatCategory(data.data),
      success: true
    };
  } catch (error) {
    return {
      data: null,
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب الفئة'
    };
  }
};