// بيانات وهمية للإحصائيات
export const statsData = {
  totalSales: 45890,
  totalOrders: 1245,
  totalProducts: 156,
  totalCustomers: 892,
  totalBoxes: 24,
  averageRating: 4.7,
  pendingOrders: 23,
  outOfStock: 8
};

// بيانات المبيعات الشهرية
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

// توزيع المبيعات حسب الفئة
export const categorySales = [
  { name: 'ميك اب', value: 35, color: '#f78b9b' },
  { name: 'Skincare', value: 28, color: '#FFDAB9' },
  { name: 'أدوات', value: 18, color: '#9CA3AF' },
  { name: 'معدات', value: 12, color: '#8B5CF6' },
  { name: 'بوكسات', value: 7, color: '#FBBF24' }
];

// بيانات الطلبات
export const ordersData = [
  {
    id: 'ORD-001',
    customer: 'سارة أحمد',
    date: '2025-03-05',
    total: 349,
    status: 'completed',
    payment: 'paid',
    items: 3,
    email: 'sara@example.com',
    phone: '0501234567',
    address: 'الرياض، حي النرجس'
  },
  {
    id: 'ORD-002',
    customer: 'نورة محمد',
    date: '2025-03-06',
    total: 189,
    status: 'processing',
    payment: 'paid',
    items: 2,
    email: 'noura@example.com',
    phone: '0507654321',
    address: 'جدة، حي الشاطئ'
  },
  {
    id: 'ORD-003',
    customer: 'لمى خالد',
    date: '2025-03-06',
    total: 529,
    status: 'pending',
    payment: 'pending',
    items: 5,
    email: 'lama@example.com',
    phone: '0551239876',
    address: 'الدمام، حي الفيصلية'
  },
  {
    id: 'ORD-004',
    customer: 'ريناد عبدالله',
    date: '2025-03-04',
    total: 79,
    status: 'shipped',
    payment: 'paid',
    items: 1,
    email: 'renad@example.com',
    phone: '0567891234',
    address: 'مكة، حي العزيزية'
  },
  {
    id: 'ORD-005',
    customer: 'جود فيصل',
    date: '2025-03-03',
    total: 429,
    status: 'cancelled',
    payment: 'refunded',
    items: 4,
    email: 'joud@example.com',
    phone: '0543216789',
    address: 'المدينة، حي النور'
  }
];

// بيانات العملاء
export const customersData = [
  {
    id: 1,
    name: 'سارة أحمد',
    email: 'sara@example.com',
    phone: '0501234567',
    totalOrders: 12,
    totalSpent: 3450,
    joined: '2024-01-15',
    lastOrder: '2025-03-05',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 2,
    name: 'نورة محمد',
    email: 'noura@example.com',
    phone: '0507654321',
    totalOrders: 8,
    totalSpent: 2190,
    joined: '2024-02-20',
    lastOrder: '2025-03-06',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: 3,
    name: 'لمى خالد',
    email: 'lama@example.com',
    phone: '0551239876',
    totalOrders: 5,
    totalSpent: 1340,
    joined: '2024-03-10',
    lastOrder: '2025-03-06',
    status: 'inactive',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
  {
    id: 4,
    name: 'ريناد عبدالله',
    email: 'renad@example.com',
    phone: '0567891234',
    totalOrders: 15,
    totalSpent: 5230,
    joined: '2023-12-05',
    lastOrder: '2025-03-04',
    status: 'active',
    avatar: 'https://i.pravatar.cc/150?img=4'
  },
  {
    id: 5,
    name: 'جود فيصل',
    email: 'joud@example.com',
    phone: '0543216789',
    totalOrders: 3,
    totalSpent: 890,
    joined: '2024-05-18',
    lastOrder: '2025-03-03',
    status: 'blocked',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }
];

// بيانات التقييمات
export const reviewsData = [
  {
    id: 1,
    product: 'ماسك العين بالكرز',
    customer: 'سارة أحمد',
    rating: 5,
    comment: 'منتج رائع جداً، النتائج مبهرة من أول استخدام',
    date: '2025-03-05',
    status: 'approved',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 2,
    product: 'كريم مرطب بالفراولة',
    customer: 'نورة محمد',
    rating: 4,
    comment: 'كريم خفيف ورائحته جميلة، بس يتمنى يكون العبوة أكبر',
    date: '2025-03-04',
    status: 'approved',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: 3,
    product: 'بوكس الكرز',
    customer: 'لمى خالد',
    rating: 5,
    comment: 'أفضل بوكس جربته، هدية مثالية',
    date: '2025-03-03',
    status: 'pending',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
  {
    id: 4,
    product: 'طقم فرش مكياج',
    customer: 'ريناد عبدالله',
    rating: 3,
    comment: 'الفرش ناعمة بس السعر مرتفع شوي',
    date: '2025-03-02',
    status: 'approved',
    avatar: 'https://i.pravatar.cc/150?img=4'
  },
  {
    id: 5,
    product: 'سيروم فيتامين C',
    customer: 'جود فيصل',
    rating: 5,
    comment: 'سيروم خفيف ويمتص بسرعة، بشرة نضرة',
    date: '2025-03-01',
    status: 'spam',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }
];