// إحصائيات المتجر
export const storeStats = {
  totalSales: 45890,
  totalOrders: 1245,
  totalUsers: 892,
  totalProducts: 156,
  pendingOrders: 23,
  lowStockProducts: 8,
  totalRevenue: 45890,
  averageOrderValue: 368,
  conversionRate: 3.2
};

// المبيعات الشهرية
export const monthlySales = [
  { month: 'يناير', sales: 3200, orders: 145 },
  { month: 'فبراير', sales: 3800, orders: 168 },
  { month: 'مارس', sales: 4200, orders: 189 },
  { month: 'أبريل', sales: 4800, orders: 210 },
  { month: 'مايو', sales: 5600, orders: 245 },
  { month: 'يونيو', sales: 6200, orders: 278 },
  { month: 'يوليو', sales: 6800, orders: 302 },
  { month: 'أغسطس', sales: 7200, orders: 325 },
  { month: 'سبتمبر', sales: 6800, orders: 298 },
  { month: 'أكتوبر', sales: 5900, orders: 267 },
  { month: 'نوفمبر', sales: 5100, orders: 234 },
  { month: 'ديسمبر', sales: 5800, orders: 256 }
];

// أفضل المنتجات مبيعاً
export const topProducts = [
  { id: 1, name: 'ماسك العين بالكرز', sales: 234, revenue: 20826, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'بوكس الكرز', sales: 189, revenue: 28161, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80' },
  { id: 3, name: 'طقم فرش مكياج', sales: 156, revenue: 29484, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 4, name: 'سيروم فيتامين C', sales: 145, revenue: 18705, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 5, name: 'بوكس الدبدوب', sales: 128, revenue: 25472, image: 'https://images.unsplash.com/photo-1545558014-9b2b8d13c6a9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80' }
];

// المنتجات
export const products = [
  { id: 1, name: 'ماسك العين بالكرز', price: 89, oldPrice: 129, stock: 45, category: 'skincare', status: 'in-stock', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-01-15' },
  { id: 2, name: 'كريم مرطب بالفراولة', price: 79, oldPrice: 119, stock: 32, category: 'skincare', status: 'in-stock', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-01-20' },
  { id: 3, name: 'سيروم فيتامين C', price: 129, oldPrice: 179, stock: 28, category: 'skincare', status: 'in-stock', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-01-25' },
  { id: 4, name: 'طقم فرش مكياج', price: 189, oldPrice: 249, stock: 15, category: 'tools', status: 'in-stock', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-02-01' },
  { id: 5, name: 'أحمر شفاه سائل مات', price: 89, oldPrice: 129, stock: 0, category: 'makeup', status: 'out-of-stock', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-02-05' },
  { id: 6, name: 'لوحة ظلال عيون', price: 159, oldPrice: 199, stock: 12, category: 'makeup', status: 'low-stock', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80', createdAt: '2025-02-10' }
];

// الفئات
export const categories = [
  { id: 1, name: 'Skincare', arabicName: 'العناية بالبشرة', productsCount: 45, image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca0e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'Makeup', arabicName: 'المكياج', productsCount: 38, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 3, name: 'Tools', arabicName: 'الأدوات', productsCount: 22, image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
  { id: 4, name: 'Boxes', arabicName: 'البوكسات', productsCount: 15, image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
];

// البوكسات
export const boxes = [
  { id: 1, name: 'بوكس الكرز', price: 149, originalPrice: 199, itemsCount: 3, status: 'in-stock', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80', icon: '🍒' },
  { id: 2, name: 'بوكس الفراولة', price: 169, originalPrice: 229, itemsCount: 3, status: 'in-stock', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80', icon: '🍓' },
  { id: 3, name: 'بوكس الدبدوب', price: 199, originalPrice: 279, itemsCount: 4, status: 'in-stock', image: 'https://images.unsplash.com/photo-1545558014-9b2b8d13c6a9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80', icon: '🧸' },
  { id: 4, name: 'روتين صباحي', price: 249, originalPrice: 329, itemsCount: 4, status: 'low-stock', image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80', icon: '☀️' },
  { id: 5, name: 'روتين ليلي', price: 299, originalPrice: 399, itemsCount: 4, status: 'in-stock', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80', icon: '🌙' }
];

// الطلبات
export const orders = [
  { id: 'ORD-001', customer: 'سارة أحمد', customerEmail: 'sara@example.com', customerPhone: '0501234567', itemsCount: 3, total: 349, status: 'delivered', paymentStatus: 'paid', date: '2025-03-05', address: 'الرياض، حي النرجس' },
  { id: 'ORD-002', customer: 'نورة محمد', customerEmail: 'noura@example.com', customerPhone: '0507654321', itemsCount: 2, total: 189, status: 'processing', paymentStatus: 'paid', date: '2025-03-06', address: 'جدة، حي الشاطئ' },
  { id: 'ORD-003', customer: 'لمى خالد', customerEmail: 'lama@example.com', customerPhone: '0551239876', itemsCount: 5, total: 529, status: 'pending', paymentStatus: 'unpaid', date: '2025-03-06', address: 'الدمام، حي الفيصلية' },
  { id: 'ORD-004', customer: 'ريناد عبدالله', customerEmail: 'renad@example.com', customerPhone: '0567891234', itemsCount: 1, total: 79, status: 'shipped', paymentStatus: 'paid', date: '2025-03-04', address: 'مكة، حي العزيزية' },
  { id: 'ORD-005', customer: 'جود فيصل', customerEmail: 'joud@example.com', customerPhone: '0543216789', itemsCount: 4, total: 429, status: 'cancelled', paymentStatus: 'refunded', date: '2025-03-03', address: 'المدينة، حي النور' }
];

// تفاصيل الطلبات
export const orderDetails = {
  'ORD-001': {
    products: [
      { name: 'ماسك العين بالكرز', quantity: 1, price: 89, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'كريم مرطب بالفراولة', quantity: 1, price: 79, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
      { name: 'بوكس الكرز', quantity: 1, price: 149, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80' }
    ],
    subtotal: 317,
    shipping: 32,
    total: 349,
    paymentMethod: 'بطاقة ائتمان'
  }
};

// المستخدمين
export const users = [
  { id: 1, name: 'سارة أحمد', email: 'sara@example.com', phone: '0501234567', ordersCount: 12, totalSpent: 3450, joined: '2024-01-15', lastOrder: '2025-03-05', status: 'active', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'نورة محمد', email: 'noura@example.com', phone: '0507654321', ordersCount: 8, totalSpent: 2190, joined: '2024-02-20', lastOrder: '2025-03-06', status: 'active', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'لمى خالد', email: 'lama@example.com', phone: '0551239876', ordersCount: 5, totalSpent: 1340, joined: '2024-03-10', lastOrder: '2025-03-06', status: 'inactive', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'ريناد عبدالله', email: 'renad@example.com', phone: '0567891234', ordersCount: 15, totalSpent: 5230, joined: '2023-12-05', lastOrder: '2025-03-04', status: 'active', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 5, name: 'جود فيصل', email: 'joud@example.com', phone: '0543216789', ordersCount: 3, totalSpent: 890, joined: '2024-05-18', lastOrder: '2025-03-03', status: 'blocked', avatar: 'https://i.pravatar.cc/150?img=5' }
];

// المراجعات
export const reviews = [
  { id: 1, product: 'ماسك العين بالكرز', userName: 'سارة أحمد', rating: 5, comment: 'منتج رائع جداً، النتائج مبهرة', date: '2025-03-05', status: 'approved', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, product: 'كريم مرطب بالفراولة', userName: 'نورة محمد', rating: 4, comment: 'كريم خفيف ورائحته جميلة', date: '2025-03-04', status: 'approved', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, product: 'بوكس الكرز', userName: 'لمى خالد', rating: 5, comment: 'أفضل بوكس جربته', date: '2025-03-03', status: 'pending', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, product: 'طقم فرش مكياج', userName: 'ريناد عبدالله', rating: 3, comment: 'الفرش ناعمة بس السعر مرتفع', date: '2025-03-02', status: 'approved', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 5, product: 'سيروم فيتامين C', userName: 'جود فيصل', rating: 5, comment: 'سيروم خفيف ويمتص بسرعة', date: '2025-03-01', status: 'spam', avatar: 'https://i.pravatar.cc/150?img=5' }
];

// الكوبونات
export const coupons = [
  { id: 1, code: 'WELCOME20', discount: 20, type: 'percentage', expiryDate: '2025-12-31', usageCount: 145, maxUses: 500, status: 'active' },
  { id: 2, code: 'SUMMER50', discount: 50, type: 'fixed', expiryDate: '2025-08-31', usageCount: 78, maxUses: 200, status: 'active' },
  { id: 3, code: 'FIRSTORDER', discount: 15, type: 'percentage', expiryDate: '2025-06-30', usageCount: 234, maxUses: 1000, status: 'active' },
  { id: 4, code: 'FLASH25', discount: 25, type: 'percentage', expiryDate: '2025-04-15', usageCount: 45, maxUses: 100, status: 'expired' },
  { id: 5, code: 'FREESHIP', discount: 25, type: 'fixed', expiryDate: '2025-05-31', usageCount: 89, maxUses: 300, status: 'active' }
];

// الإشعارات
export const notifications = [
  { id: 1, type: 'order', text: 'طلب جديد من سارة أحمد', time: 'منذ 5 دقائق', read: false },
  { id: 2, type: 'review', text: 'تقييم جديد على بوكس الكرز', time: 'منذ 15 دقيقة', read: false },
  { id: 3, type: 'stock', text: 'منتج "ماسك العين" أوشك على النفاد', time: 'منذ ساعة', read: false },
  { id: 4, type: 'user', text: 'مستخدم جديد: نورة محمد', time: 'منذ 3 ساعات', read: true },
  { id: 5, type: 'coupon', text: 'كوبون خصم 20% على وشك الانتهاء', time: 'منذ 5 ساعات', read: true }
];

// إعدادات الموقع
export const settings = {
  siteName: 'LILIES',
  siteEmail: 'info@lilies.com',
  sitePhone: '+966 50 123 4567',
  siteAddress: 'الرياض، حي النرجس',
  currency: 'USD',
  language: 'ar',
  timezone: 'Asia/Riyadh',
  shippingCost: 15,
  freeShippingThreshold: 200,
  paymentMethods: {
    cod: true,
    stripe: true,
    paypal: false
  },
  socialMedia: {
    facebook: 'https://facebook.com/lilies',
    instagram: 'https://instagram.com/lilies.store',
    twitter: 'https://twitter.com/lilies',
    whatsapp: 'https://wa.me/966501234567'
  }
};