import { useState, useEffect } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaImage, FaSearch,
  FaTimes, FaSave
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCategories } from '../../../core/context/CategoryContext';
import DataTable from '../components/common/DataTable';
import ConfirmModal from '../components/common/ConfirmModal';

const Categories = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCategories, setFilteredCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    arabicName: '',
    description: '',
    image: null
  });

  useEffect(() => {
    const filtered = categories.filter(cat =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.arabicName.includes(searchQuery)
    );
    setFilteredCategories(filtered);
  }, [categories, searchQuery]);

  const handleOpenModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        arabicName: category.arabicName,
        description: category.description || '',
        image: category.image
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        arabicName: '',
        description: '',
        image: null
      });
    }
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.arabicName) {
      toast.error('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        ...formData,
        image: formData.image || editingCategory.image
      });
      toast.success('تم تعديل الفئة بنجاح');
    } else {
      addCategory({
        ...formData,
        image: formData.image || 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca0e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
      });
      toast.success('تم إضافة الفئة بنجاح');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    deleteCategory(id);
    toast.success('تم حذف الفئة بنجاح');
    setShowDeleteModal(false);
  };

  const columns = [
    {
      header: 'الصورة',
      field: 'image',
      render: (value) => (
        <img src={value} alt="category" className="w-10 h-10 rounded-lg object-cover" />
      )
    },
    {
      header: 'اسم الفئة (إنجليزي)',
      field: 'name'
    },
    {
      header: 'اسم الفئة (عربي)',
      field: 'arabicName'
    },
    {
      header: 'عدد المنتجات',
      field: 'productsCount'
    },
    {
      header: 'الوصف',
      field: 'description',
      render: (value) => (
        <p className="text-sm text-gray-600 line-clamp-2 max-w-xs">{value || '-'}</p>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            إدارة <span className="font-bold text-[#f78b9b]">الفئات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            إجمالي الفئات: {categories.length}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl text-sm hover:bg-[#ff9eb0] transition-all flex items-center gap-2"
        >
          <FaPlus size={14} />
          <span>إضافة فئة</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن فئة..."
            className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredCategories}
        loading={loading}
        actions={[
          {
            icon: <FaEdit size={14} />,
            label: 'تعديل',
            onClick: (row) => handleOpenModal(row),
            className: 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaTrash size={14} />,
            label: 'حذف',
            onClick: (row) => {
              setCategoryToDelete(row);
              setShowDeleteModal(true);
            },
            className: 'text-red-500 hover:bg-red-50'
          }
        ]}
      />

      {/* نافذة إضافة/تعديل فئة */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl">
            <h3 className="text-xl font-medium text-gray-800 mb-4">
              {editingCategory ? 'تعديل الفئة' : 'إضافة فئة جديدة'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الفئة (إنجليزي) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  placeholder="Skincare"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الفئة (عربي) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.arabicName}
                  onChange={(e) => setFormData({...formData, arabicName: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  placeholder="العناية بالبشرة"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الوصف
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                  placeholder="وصف الفئة..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  صورة الفئة
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center">
                  {formData.image ? (
                    <div className="relative">
                      <img src={formData.image} alt="category" className="w-20 h-20 mx-auto rounded-lg object-cover" />
                      <button
                        onClick={() => setFormData({...formData, image: null})}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <FaTrash size={10} />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <FaImage className="text-3xl text-gray-300 mx-auto mb-2" />
                      <span className="text-sm text-gray-400">انقر لاختيار صورة</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setFormData({
                              ...formData,
                              image: URL.createObjectURL(file)
                            });
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all flex items-center justify-center gap-2"
              >
                <FaSave size={14} />
                حفظ
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* نافذة تأكيد الحذف */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDelete(categoryToDelete.id)}
        title="حذف الفئة"
        message={`هل أنت متأكد من حذف الفئة "${categoryToDelete?.arabicName}"؟`}
        type="danger"
      />
    </div>
  );
};

export default Categories;