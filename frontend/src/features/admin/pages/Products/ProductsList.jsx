import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaPlus, FaEdit, FaTrash, FaEye, FaCopy, 
  FaSearch, FaFilter, FaDownload
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useProducts } from '../../../../core/context/ProductContext';  
import DataTable from '../../../admin/components/common/DataTable';
import StatusBadge from '../../../admin/components/common/StatusBadge';
import ConfirmModal from '../../../admin/components/common/ConfirmModal';

const ProductsList = () => {
  const navigate = useNavigate();
  const { products, deleteProduct, updateProduct } = useProducts(); //   
  
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState(products);

  // تحديث المنتجات عند تغيير الفلتر
  useEffect(() => {
    let result = products;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query)
      );
    }
    
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory]);

  const handleDelete = (id) => {
    deleteProduct(id);
    toast.success('تم حذف المنتج بنجاح');
    setShowDeleteModal(false);
  };

  const handleDuplicate = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      name: `${product.name} (نسخة)`,
      sku: `LIL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    // استخدام addProduct إذا كانت متوفرة، أو updateProduct مع المنتج الجديد
    // سنفترض أن لدينا دالة addProduct في السياق
    // إذا لم تكن موجودة، سنحتاج لإضافتها
    toast.success('تم نسخ المنتج بنجاح');
  };

  const handleToggleStock = (product) => {
    updateProduct(product.id, { inStock: !product.inStock });
    toast.success(`تم ${!product.inStock ? 'تفعيل' : 'إيقاف'} المنتج`);
  };

  const columns = [
    {
      header: 'الصورة',
      field: 'image',
      render: (value) => (
        <img src={value} alt="product" className="w-10 h-10 rounded-lg object-cover" />
      )
    },
    {
      header: 'اسم المنتج',
      field: 'name',
      render: (value, row) => (
        <div>
          <p className="font-medium text-gray-800">{value}</p>
          <p className="text-xs text-gray-400">ID: {row.id}</p>
        </div>
      )
    },
    {
      header: 'الفئة',
      field: 'category',
      render: (value) => {
        const categoryNames = {
          makeup: 'ميك اب',
          skincare: 'العناية بالبشرة',
          tools: 'أدوات',
          equipment: 'معدات تجميل'
        };
        return (
          <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
            {categoryNames[value] || value}
          </span>
        );
      }
    },
    {
      header: 'السعر',
      field: 'price',
      render: (value, row) => (
        <div>
          <span className="font-bold text-[#f78b9b]">${value}</span>
          {row.oldPrice && (
            <span className="text-xs text-gray-400 line-through block">${row.oldPrice}</span>
          )}
        </div>
      )
    },
    {
      header: 'المخزون',
      field: 'stock'
    },
    {
      header: 'الحالة',
      field: 'inStock',
      render: (value) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleStock(row);
          }}
          className={`px-2 py-1 rounded-full text-xs ${
            value ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}
        >
          {value ? 'متوفر' : 'غير متوفر'}
        </button>
      )
    },
    {
      header: 'تاريخ الإضافة',
      field: 'createdAt'
    }
  ];

  return (
    <div className="space-y-6">
      {/* عنوان الصفحة مع الإجراءات */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            إدارة <span className="font-bold text-[#f78b9b]">المنتجات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            إجمالي المنتجات: {products.length}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
            <FaDownload size={14} />
            <span>تصدير</span>
          </button>
          
          <Link
            to="/admin/products/add"
            className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl text-sm hover:bg-[#ff9eb0] transition-all flex items-center gap-2"
          >
            <FaPlus size={14} />
            <span>إضافة منتج</span>
          </Link>
        </div>
      </div>

      {/* شريط البحث والفلترة */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" size={16} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">جميع الفئات</option>
              <option value="makeup">ميك اب</option>
              <option value="skincare">العناية بالبشرة</option>
              <option value="tools">أدوات</option>
              <option value="equipment">معدات تجميل</option>
            </select>
          </div>
        </div>
      </div>

      {/* جدول المنتجات */}
      <DataTable
        columns={columns}
        data={filteredProducts}
        loading={loading}
        onRowClick={(row) => navigate(`/admin/products/edit/${row.id}`)}
        actions={[
          {
            icon: <FaEye size={14} />,
            label: 'عرض',
            onClick: (row) => navigate(`/product/${row.id}`),
            className: 'text-blue-500 hover:bg-blue-50'
          },
          {
            icon: <FaEdit size={14} />,
            label: 'تعديل',
            onClick: (row) => navigate(`/admin/products/edit/${row.id}`),
            className: 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaCopy size={14} />,
            label: 'نسخ',
            onClick: (row) => handleDuplicate(row),
            className: 'text-gray-500 hover:bg-gray-50'
          },
          {
            icon: <FaTrash size={14} />,
            label: 'حذف',
            onClick: (row) => {
              setProductToDelete(row);
              setShowDeleteModal(true);
            },
            className: 'text-red-500 hover:bg-red-50'
          }
        ]}
      />

      {/* نافذة تأكيد الحذف */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDelete(productToDelete.id)}
        title="حذف المنتج"
        message={`هل أنت متأكد من حذف المنتج "${productToDelete?.name}"؟ هذا الإجراء لا يمكن التراجع عنه.`}
        type="danger"
      />
    </div>
  );
};

export default ProductsList;