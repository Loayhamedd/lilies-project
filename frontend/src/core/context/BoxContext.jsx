import React, { createContext, useState, useContext, useEffect } from 'react';

const defaultBoxes = [
  {
    id: 'cherry',
    title: 'بوكس الكرز',
    subtitle: 'سحر الكرز',
    price: 149,
    originalPrice: 199,
    rating: 4.8,
    reviews: 128,
    image: '/src/assets/products/cherry.jpg',
    icon: '🍒',
    category: 'ready',
    items: [
      { name: 'ماسك العين بالكرز', quantity: 1, value: 89 },
      { name: 'كريم مرطب بنكهة الكرز', quantity: 1, value: 79 },
      { name: 'زيت تدليك بخلاصة الكرز', quantity: 1, value: 71 }
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-01-15'
  },
  {
    id: 'strawberry',
    title: 'بوكس الفراولة',
    subtitle: 'نضارة الفراولة',
    price: 169,
    originalPrice: 229,
    rating: 4.9,
    reviews: 156,
    image: '/src/assets/products/strawberry.jpg',
    icon: '🍓',
    category: 'ready',
    items: [
      { name: 'سيروم الفراولة', quantity: 1, value: 99 },
      { name: 'كريم نهار بالفراولة', quantity: 1, value: 89 },
      { name: 'تونر الفراولة', quantity: 1, value: 71 }
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-01-20'
  },
  {
    id: 'teddy',
    title: 'بوكس الدبدوب',
    subtitle: 'حكاية دبدوب',
    price: 199,
    originalPrice: 279,
    rating: 4.7,
    reviews: 89,
    image: '/src/assets/products/teddy.png',
    icon: '🧸',
    category: 'ready',
    items: [
      { name: 'لوشن جسم معطر', quantity: 1, value: 89 },
      { name: 'شامبو لطيف', quantity: 1, value: 69 },
      { name: 'كريم أطفال', quantity: 1, value: 59 },
      { name: 'دبدوب صغير', quantity: 1, value: 62 }
    ],
    inStock: true,
    featured: false,
    createdAt: '2025-02-01'
  },
  {
    id: 'morning',
    title: 'روتين صباحي',
    subtitle: 'صباح النضارة',
    price: 249,
    originalPrice: 329,
    rating: 4.9,
    reviews: 67,
    image: '/src/assets/home/morning.jpg',
    icon: '☀️',
    category: 'routines',
    items: [
      { name: 'غسول صباحي', quantity: 1, value: 89 },
      { name: 'تونر منعش', quantity: 1, value: 69 },
      { name: 'كريم نهار بحماية SPF', quantity: 1, value: 99 },
      { name: 'سيروم فيتامين C', quantity: 1, value: 72 }
    ],
    inStock: true,
    featured: true,
    createdAt: '2025-02-10'
  },
  {
    id: 'night',
    title: 'روتين ليلي',
    subtitle: 'ليلة الجمال',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 78,
    image: '/src/assets/products/night.jpg',
    icon: '🌙',
    category: 'routines',
    items: [
      { name: 'مزيل مكياج لطيف', quantity: 1, value: 79 },
      { name: 'غسول ليلي', quantity: 1, value: 89 },
      { name: 'كريم ليلي مغذي', quantity: 1, value: 119 },
      { name: 'زيت ليلي للوجه', quantity: 1, value: 112 }
    ],
    inStock: false,
    featured: false,
    createdAt: '2025-02-15'
  }
];

const BoxContext = createContext();

export const useBoxes = () => {
  const context = useContext(BoxContext);
  if (!context) {
    throw new Error('useBoxes must be used within a BoxProvider');
  }
  return context;
};

export const BoxProvider = ({ children }) => {
  // تحميل البوكسات من localStorage أو استخدام البيانات الافتراضية
  const [boxes, setBoxes] = useState(() => {
    const savedBoxes = localStorage.getItem('boxes');
    return savedBoxes ? JSON.parse(savedBoxes) : defaultBoxes;
  });

  // حفظ البوكسات في localStorage عند التغيير
  useEffect(() => {
    localStorage.setItem('boxes', JSON.stringify(boxes));
  }, [boxes]);

  // إضافة بوكس جديد
  const addBox = (boxData) => {
    const newBox = {
      ...boxData,
      rating: 0,
      reviews: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setBoxes(prev => [newBox, ...prev]);
    return newBox;
  };

  // تعديل بوكس
  const updateBox = (id, updatedData) => {
    setBoxes(prev => 
      prev.map(box => {
        if (typeof id === 'number' && typeof box.id === 'number') {
          return box.id === id ? { ...box, ...updatedData } : box;
        } else {
          return box.id == id ? { ...box, ...updatedData } : box; // مقارنة غير صارمة
        }
      })
    );
  };

  // حذف بوكس
  const deleteBox = (id) => {
    setBoxes(prev => prev.filter(box => {
      if (typeof id === 'number' && typeof box.id === 'number') {
        return box.id !== id;
      } else {
        return box.id != id; // مقارنة غير صارمة
      }
    }));
  };

  // الحصول على بوكس بواسطة ID - للتعامل مع كلا النوعين
  const getBoxById = (id) => {
    return boxes.find(box => {
      // إذا كان   من نفس النوع
      if (typeof id === typeof box.id) {
        return box.id === id;
      }
      // إذا كانا مختلفين (أحدهما نص والآخر رقم)، نحول للرقم للمقارنة
      const numId = parseInt(id);
      const numBoxId = parseInt(box.id);
      return !isNaN(numId) && !isNaN(numBoxId) && numId === numBoxId;
    });
  };

  // الحصول على بوكسات حسب الفئة
  const getBoxesByCategory = (category) => {
    if (category === 'all') return boxes;
    return boxes.filter(box => box.category === category);
  };

  // البحث عن بوكسات
  const searchBoxes = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return boxes.filter(box => 
      box.title?.toLowerCase().includes(lowercaseQuery) ||
      box.subtitle?.toLowerCase().includes(lowercaseQuery)
    );
  };

  return (
    <BoxContext.Provider
      value={{
        boxes,
        addBox,
        updateBox,
        deleteBox,
        getBoxById,
        getBoxesByCategory,
        searchBoxes
      }}
    >
      {children}
    </BoxContext.Provider>
  );
};