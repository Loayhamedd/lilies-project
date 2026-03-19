// إدارة البوكسات
import api from './axios';

const formatBox = (item) => {
  let imageUrl = '';
  if (item.image?.url) {
    imageUrl = `http://localhost:1337${item.image.url}`;
  } else if (item.image?.data?.attributes?.url) {
    imageUrl = `http://localhost:1337${item.image.data.attributes.url}`;
  }

  // معالجة القصة (إذا كانت blocks)
  const extractText = (blocks) => {
    if (!blocks) return '';
    try {
      if (Array.isArray(blocks)) {
        return blocks
          .map(block => block.children?.map(child => child.text).join(' ') || '')
          .join(' ');
      }
      return String(blocks);
    } catch {
      return '';
    }
  };

  // معالجة items (JSON)
  let items = [];
  if (item.items) {
    try {
      if (typeof item.items === 'string') {
        items = JSON.parse(item.items);
      } else if (Array.isArray(item.items)) {
        items = item.items;
      }
    } catch {
      items = [];
    }
  }

  return {
    id: item.id,
    documentId: item.documentId,
    title: item.title || '',
    subtitle: item.subtitle || '',
    story: extractText(item.story),
    storyFull: extractText(item.storyFull),
    price: parseFloat(item.price) || 0,
    originalPrice: item.originalPrice ? parseFloat(item.originalPrice) : null,
    image: imageUrl,
    icon: item.icon || '🎁',
    category: item.category || 'ready',
    items: items,
    inStock: item.inStock !== false,
    featured: item.featured || false,
    rating: parseFloat(item.rating) || 0,
    reviews: item.reviews || 0,
    timeNeeded: item.timeNeeded || '١٥ دقيقة',
    occasions: item.occasions || [],
    benefits: item.benefits || [],
    ingredients: item.ingredients || [],
    sku: item.sku || '',
    tags: item.tags || [],
    brand: item.brand || 'LILIES',
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

// جلب جميع البوكسات
export const getBoxes = async (params = {}) => {
  try {
    const { data } = await api.get('/boxes', {
      params: {
        populate: { image: { fields: ['url'] } },
        sort: ['createdAt:desc'],
        ...params
      }
    });
    
    return {
      data: data.data.map(formatBox),
      meta: data.meta,
      success: true
    };
  } catch (error) {
    console.error('Error fetching boxes:', error);
    return {
      data: [],
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب البوكسات'
    };
  }
};

// جلب بوكس واحد
export const getBox = async (id) => {
  try {
    const { data } = await api.get(`/boxes/${id}`, {
      params: {
        populate: { image: { fields: ['url'] } }
      }
    });
    
    return {
      data: formatBox(data.data),
      success: true
    };
  } catch (error) {
    return {
      data: null,
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب البوكس'
    };
  }
};

// جلب البوكسات المميزة
export const getFeaturedBoxes = async () => {
  return getBoxes({
    filters: { featured: { $eq: true } },
    pagination: { limit: 6 }
  });
};