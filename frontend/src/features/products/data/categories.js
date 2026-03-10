// هذا الملف لقراءة الفئات من localStorage
export const getCategories = () => {
  try {
    const saved = localStorage.getItem('categories');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('خطأ في قراءة الفئات:', error);
  }
  
  // الفئات الافتراضية إذا لم توجد في localStorage
  return [
    { id: 1, name: 'Skincare', arabicName: 'العناية بالبشرة', icon: '🧴' },
    { id: 2, name: 'Makeup', arabicName: 'المكياج', icon: '💄' },
    { id: 3, name: 'Tools', arabicName: 'الأدوات', icon: '🪞' },
    { id: 4, name: 'Equipment', arabicName: 'معدات تجميل', icon: '⚡' }
  ];
};

// دالة للحصول على اسم الفئة بالعربية
export const getCategoryArabicName = (categoryId) => {
  const categories = getCategories();
  const category = categories.find(c => c.name.toLowerCase() === categoryId?.toLowerCase());
  return category?.arabicName || categoryId;
};

// دالة للحصول على أيقونة الفئة
export const getCategoryIcon = (categoryId) => {
  const categories = getCategories();
  const category = categories.find(c => c.name.toLowerCase() === categoryId?.toLowerCase());
  return category?.icon || '📁';
};