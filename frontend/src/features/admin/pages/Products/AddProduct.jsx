import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaSave, FaTimes, FaUpload, FaPlus, FaTrash,
  FaImage, FaTag, FaDollarSign, FaBox, FaList
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useProducts } from '../../../../core/context/ProductContext'; // ✅ استيراد

const AddProduct = () => {
  const navigate = useNavigate();
  const { addProduct } = useProducts(); // ✅ استخدام السياق
  
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    brand: 'LILIES',
    price: '',
    oldPrice: '',
    stock: '',
    ingredients: '',
    howToUse: '',
    tags: [],
    inStock: true,
    sku: `LIL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
  });

  const [tagInput, setTagInput] = useState('');

  const categories = [
    { id: 'skincare', name: 'العناية بالبشرة' },
    { id: 'makeup', name: 'المكياج' },
    { id: 'tools', name: 'الأدوات' },
    { id: 'equipment', name: 'معدات تجميل' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...newImages]);
    if (!mainImage && newImages.length > 0) {
      setMainImage(newImages[0]);
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    if (mainImage === images[index]) {
      setMainImage(newImages[0] || null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // التحقق من الحقول المطلوبة
    if (!formData.name || !formData.price || !formData.category) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      setLoading(false);
      return;
    }

    // تجهيز بيانات المنتج
    const productData = {
      ...formData,
      id: Date.now(),
      image: mainImage || 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      price: parseFloat(formData.price),
      oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
      stock: parseInt(formData.stock) || 0,
      rating: 0,
      reviews: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    // إضافة المنتج
    addProduct(productData);
    
    toast.success('تم إضافة المنتج بنجاح');
    setLoading(false);
    navigate('/admin/products');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* عنوان الصفحة */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-light text-gray-800">
          إضافة <span className="font-bold text-[#f78b9b]">منتج جديد</span>
        </h1>
        <button
          onClick={() => navigate('/admin/products')}
          className="px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2"
        >
          <FaTimes size={14} />
          <span>إلغاء</span>
        </button>
      </div>

      {/* نموذج الإضافة */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* قسم الصور */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaImage className="text-[#f78b9b]" />
            صور المنتج
          </h2>

          <div className="grid grid-cols-4 gap-4 mb-4">
            {images.map((img, index) => (
              <div key={index} className="relative group">
                <img
                  src={img}
                  alt={`product-${index}`}
                  className={`w-full h-24 object-cover rounded-lg cursor-pointer ${
                    mainImage === img ? 'ring-2 ring-[#f78b9b]' : ''
                  }`}
                  onClick={() => setMainImage(img)}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <FaTrash size={10} />
                </button>
                {mainImage === img && (
                  <span className="absolute bottom-1 right-1 text-[10px] bg-[#f78b9b] text-white px-1 rounded">
                    رئيسية
                  </span>
                )}
              </div>
            ))}

            <label className="border-2 border-dashed border-gray-200 rounded-lg h-24 flex flex-col items-center justify-center cursor-pointer hover:border-[#f78b9b] transition-colors">
              <FaUpload className="text-gray-400 mb-1" />
              <span className="text-xs text-gray-400">إضافة صورة</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          <p className="text-xs text-gray-400">
            * انقر على الصورة لتعيينها كصورة رئيسية
          </p>
        </div>

        {/* المعلومات الأساسية */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaBox className="text-[#f78b9b]" />
            المعلومات الأساسية
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                اسم المنتج <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="مثال: ماسك العين بالكرز"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الفئة <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              >
                <option value="">اختر الفئة</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                العلامة التجارية
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="LILIES"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SKU (رمز المنتج)
              </label>
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="LIL-XXXXXX"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              وصف المنتج <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="اكتب وصفاً تفصيلياً للمنتج..."
            />
          </div>
        </div>

        {/* السعر والمخزون */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaDollarSign className="text-[#f78b9b]" />
            السعر والمخزون
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                السعر ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                سعر الخصم ($)
              </label>
              <input
                type="number"
                name="oldPrice"
                value={formData.oldPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الكمية في المخزون
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="0"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={(e) => setFormData(prev => ({ ...prev, inStock: e.target.checked }))}
                className="w-4 h-4 rounded border-gray-300 text-[#f78b9b] focus:ring-[#f78b9b]"
              />
              <span className="text-sm text-gray-700">متوفر في المخزون</span>
            </label>
          </div>
        </div>

        {/* التفاصيل الإضافية */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaList className="text-[#f78b9b]" />
            التفاصيل الإضافية
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                المكونات
              </label>
              <textarea
                name="ingredients"
                value={formData.ingredients}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="مستخلص الكرز، فيتامين E، زبدة الشيا..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                طريقة الاستخدام
              </label>
              <textarea
                name="howToUse"
                value={formData.howToUse}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="يوضع على البشرة النظيفة بحركات دائرية..."
              />
            </div>
          </div>
        </div>

        {/* الوسوم */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaTag className="text-[#f78b9b]" />
            الوسوم (Tags)
          </h2>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="أضف وسماً..."
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
            >
              <FaPlus size={14} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm flex items-center gap-2"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <FaTimes size={10} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* أزرار الإجراءات */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-[#f78b9b] to-[#FFDAB9] text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>جاري الحفظ...</span>
              </>
            ) : (
              <>
                <FaSave size={16} />
                <span>حفظ المنتج</span>
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="px-6 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;