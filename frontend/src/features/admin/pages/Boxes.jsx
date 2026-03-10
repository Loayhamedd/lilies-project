import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaPlus, FaEdit, FaTrash, FaEye, FaCopy, 
  FaSearch, FaFilter, FaStar
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useBoxes } from '../../../core/context/BoxContext';
import DataTable from '../components/common/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import ConfirmModal from '../components/common/ConfirmModal';

const Boxes = () => {
  const navigate = useNavigate();
  const { boxes, deleteBox, updateBox, addBox } = useBoxes();
  
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [boxToDelete, setBoxToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredBoxes, setFilteredBoxes] = useState([]);

  // تحديث البوكسات عند تغيير الفلتر أو تحميل البيانات
  useEffect(() => {
    let result = boxes;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title?.toLowerCase().includes(query) ||
        b.subtitle?.toLowerCase().includes(query)
      );
    }
    
    if (selectedCategory !== 'all') {
      result = result.filter(b => b.category === selectedCategory);
    }
    
    setFilteredBoxes(result);
    setLoading(false);
  }, [boxes, searchQuery, selectedCategory]);

  const handleDelete = (id) => {
    deleteBox(id);
    toast.success('تم حذف البوكس بنجاح');
    setShowDeleteModal(false);
  };

  const handleDuplicate = (box) => {
    const newBox = {
      ...box,
      id: `box-${Date.now()}`,
      title: `${box.title} (نسخة)`,
      createdAt: new Date().toISOString().split('T')[0],
      rating: 0,
      reviews: 0
    };
    addBox(newBox);
    toast.success('تم نسخ البوكس بنجاح');
  };

  const handleToggleStock = (box) => {
    updateBox(box.id, { inStock: !box.inStock });
    toast.success(`تم ${!box.inStock ? 'تفعيل' : 'إيقاف'} البوكس`);
  };

  const handleToggleFeatured = (box) => {
    updateBox(box.id, { featured: !box.featured });
    toast.success(`تم ${!box.featured ? 'تفعيل' : 'إلغاء'} المميز`);
  };

  // ✅ دالة النقر على الصف - تذهب إلى صفحة التفاصيل في الموقع
  const handleRowClick = (box) => {
    // فتح صفحة تفاصيل البوكس في الموقع في تبويب جديد
    window.open(`/box/${box.id}`, '_blank');
    // أو إذا كنت تريد فتحها في نفس التبويب:
    // navigate(`/box/${box.id}`);
  };

  const columns = [
    {
      header: 'الصورة',
      field: 'image',
      render: (value, row) => (
        <div className="relative">
          <img src={value} alt={row.title} className="w-10 h-10 rounded-lg object-cover" />
          <span className="absolute -top-1 -right-1 text-xs">{row.icon || '🎁'}</span>
        </div>
      )
    },
    {
      header: 'اسم البوكس',
      field: 'title',
      render: (value, row) => (
        <div>
          <p className="font-medium text-gray-800">{value}</p>
          <p className="text-xs text-gray-400">{row.subtitle || ''}</p>
        </div>
      )
    },
    {
      header: 'الفئة',
      field: 'category',
      render: (value) => {
        const categoryNames = {
          ready: 'بوكس جاهز',
          routines: 'روتين عناية',
          custom: 'بوكس مخصص'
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
          {row.originalPrice && (
            <span className="text-xs text-gray-400 line-through block">${row.originalPrice}</span>
          )}
        </div>
      )
    },
    {
      header: 'عدد المنتجات',
      field: 'items',
      render: (value) => (
        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
          {value?.length || 0} منتجات
        </span>
      )
    },
    {
      header: 'التقييم',
      field: 'rating',
      render: (value, row) => (
        <div className="flex items-center gap-1">
          <FaStar className="text-yellow-400 text-xs" />
          <span className="text-sm text-gray-600">{value || 0}</span>
          <span className="text-xs text-gray-400">({row.reviews || 0})</span>
        </div>
      )
    },
    {
      header: 'مميز',
      field: 'featured',
      render: (value, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleFeatured(row);
          }}
          className={`px-2 py-1 rounded-full text-xs ${
            value ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {value ? 'مميز' : 'عادي'}
        </button>
      )
    },
    {
      header: 'الحالة',
      field: 'inStock',
      render: (value, row) => (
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
            إدارة <span className="font-bold text-[#f78b9b]">البوكسات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            إجمالي البوكسات: {boxes.length}
          </p>
        </div>

        <Link
          to="/admin/boxes/add"
          className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl text-sm hover:bg-[#ff9eb0] transition-all flex items-center gap-2"
        >
          <FaPlus size={14} />
          <span>إضافة بوكس</span>
        </Link>
      </div>

      {/* شريط البحث والفلترة */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن بوكس..."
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
              <option value="all">جميع البوكسات</option>
              <option value="ready">بوكسات جاهزة</option>
              <option value="routines">روتين عناية</option>
              <option value="custom">بوكسات مخصصة</option>
            </select>
          </div>
        </div>
      </div>

      {/* جدول البوكسات */}
      <DataTable
        columns={columns}
        data={filteredBoxes}
        loading={loading}
        onRowClick={handleRowClick}  // ✅ استخدام الدالة الجديدة
        actions={[
          {
            icon: <FaEye size={14} />,
            label: 'عرض التفاصيل',
            onClick: (row) => window.open(`/box/${row.id}`, '_blank'), // ✅ فتح في تبويب جديد
            className: 'text-blue-500 hover:bg-blue-50'
          },
          {
            icon: <FaEdit size={14} />,
            label: 'تعديل',
            onClick: (row) => navigate(`/admin/boxes/edit/${row.id}`),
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
              setBoxToDelete(row);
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
        onConfirm={() => handleDelete(boxToDelete.id)}
        title="حذف البوكس"
        message={`هل أنت متأكد من حذف البوكس "${boxToDelete?.title}"؟ هذا الإجراء لا يمكن التراجع عنه.`}
        type="danger"
      />
    </div>
  );
};

export default Boxes;