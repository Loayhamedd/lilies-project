// إدارة المنتجات
import api from './axios';

// دالة مساعدة لتحويل بيانات المنتج من Strapi إلى شكل يتوافق مع الواجهة
const formatProduct = (item) => {
  // استخراج رابط الصورة الرئيسية
  let imageUrl = '';
  if (item.image?.url) {
    imageUrl = `http://localhost:1337${item.image.url}`;
  } else if (item.image?.data?.attributes?.url) {
    imageUrl = `http://localhost:1337${item.image.data.attributes.url}`;
  }

  // استخراج اسم الفئة
  let categoryName = '';
  let categoryId = null;
  if (item.category?.data) {
    categoryName = item.category.data.attributes?.name || '';
    categoryId = item.category.data.id;
  } else if (item.category?.name) {
    categoryName = item.category.name;
    categoryId = item.category.id;
  }

  // معالجة معرض الصور
  let gallery = [];
  if (item.gallery) {
    try {
      if (typeof item.gallery === 'string') {
        gallery = JSON.parse(item.gallery);
      } else if (Array.isArray(item.gallery)) {
        gallery = item.gallery;
      }
    } catch {
      gallery = [];
    }
  }

  // معالجة الوصف (إذا كان من نوع blocks)
  let descriptionText = '';
  if (item.description) {
    try {
      if (Array.isArray(item.description)) {
        descriptionText = item.description
          .map(block => block.children?.map(child => child.text).join(' ') || '')
          .join(' ');
      } else if (typeof item.description === 'string') {
        descriptionText = item.description;
      }
    } catch {
      descriptionText = '';
    }
  }

  return {
    id: item.id,
    documentId: item.documentId,
    name: item.name || '',
    description: descriptionText,
    price: parseFloat(item.price) || 0,
    oldPrice: item.oldPrice ? parseFloat(item.oldPrice) : null,
    image: imageUrl,
    category: categoryName,
    categoryId: categoryId,
    brand: item.brand || 'LILIES',
    sku: item.sku || '',
    tags: item.tags || [],
    quantity: item.quantity || 0,
    inStock: item.inStock !== false,
    rating: parseFloat(item.rating) || 0,
    reviews: item.reviews || 0,
    gallery: gallery,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
};

// جلب جميع المنتجات
export const getProducts = async (params = {}) => {
  try {
    const { data } = await api.get('/products', {
      params: {
        populate: {
          image: { fields: ['url'] },
          category: { populate: '*' },
        },
        sort: ['createdAt:desc'],
        ...params
      }
    });
    
    return {
      data: data.data.map(formatProduct),
      meta: data.meta,
      success: true
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    return {
      data: [],
      meta: {},
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب المنتجات'
    };
  }
};

// جلب منتج واحد بالـ ID
export const getProduct = async (id) => {
  try {
    const { data } = await api.get(`/products/${id}`, {
      params: {
        populate: {
          image: { fields: ['url'] },
          category: { populate: '*' },
        }
      }
    });
    
    return {
      data: formatProduct(data.data),
      success: true
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      data: null,
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب المنتج'
    };
  }
};

// جلب منتجات حسب الفئة
export const getProductsByCategory = async (categoryId) => {
  return getProducts({
    filters: {
      category: {
        id: { $eq: categoryId }
      }
    }
  });
};

// البحث عن منتجات
export const searchProducts = async (query) => {
  return getProducts({
    filters: {
      $or: [
        { name: { $containsi: query } },
        { description: { $containsi: query } },
        { brand: { $containsi: query } }
      ]
    }
  });
};