import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  FaSave, FaTimes, FaUpload, FaPlus, FaTrash,
  FaImage, FaTag, FaDollarSign, FaGift, FaList,
  FaStar, FaArrowLeft
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useBoxes } from '../../../../core/context/BoxContext';

const AddBox = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addBox, updateBox, getBoxById } = useBoxes();
  
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  const [products, setProducts] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    story: '',
    storyFull: '',
    price: '',
    originalPrice: '',
    icon: '🎁',
    category: 'ready',
    timeNeeded: '١٥ دقيقة',
    occasions: [],
    benefits: [],
    inStock: true,
    featured: false
  });

  const [occasionInput, setOccasionInput] = useState('');
  const [benefitInput, setBenefitInput] = useState('');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);

  const categories = [
    { id: 'ready', name: 'بوكس جاهز' },
    { id: 'routines', name: 'روتين عناية' },
    { id: 'custom', name: 'بوكس مخصص' }
  ];

  const iconOptions = [
    '🎁', '🍒', '🍓', '🧸', '☀️', '🌙', '✨', '🌸', '🌹', '💐', '🎀', '💝'
  ];

  // تحميل بيانات البوكس إذا كان في وضع التعديل
  useEffect(() => {
    if (id) {
      setIsEditing(true);
      const box = getBoxById(id);
      if (box) {
        setFormData({
          title: box.title || '',
          subtitle: box.subtitle || '',
          story: box.story || '',
          storyFull: box.storyFull || '',
          price: box.price || '',
          originalPrice: box.originalPrice || '',
          icon: box.icon || '🎁',
          category: box.category || 'ready',
          timeNeeded: box.timeNeeded || '١٥ دقيقة',
          occasions: box.occasions || [],
          benefits: box.benefits || [],
          inStock: box.inStock !== undefined ? box.inStock : true,
          featured: box.featured || false
        });
        setProducts(box.items || []);
        if (box.image) {
          setMainImage(box.image);
          setImages([box.image]);
        }
      }
    }
  }, [id, getBoxById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddOccasion = () => {
    if (occasionInput.trim() && !formData.occasions.includes(occasionInput.trim())) {
      setFormData(prev => ({
        ...prev,
        occasions: [...prev.occasions, occasionInput.trim()]
      }));
      setOccasionInput('');
    }
  };

  const handleRemoveOccasion = (item) => {
    setFormData(prev => ({
      ...prev,
      occasions: prev.occasions.filter(o => o !== item)
    }));
  };

  const handleAddBenefit = () => {
    if (benefitInput.trim() && !formData.benefits.includes(benefitInput.trim())) {
      setFormData(prev => ({
        ...prev,
        benefits: [...prev.benefits, benefitInput.trim()]
      }));
      setBenefitInput('');
    }
  };

  const handleRemoveBenefit = (item) => {
    setFormData(prev => ({
      ...prev,
      benefits: prev.benefits.filter(b => b !== item)
    }));
  };

  const handleAddProduct = () => {
    if (productName.trim() && productPrice) {
      setProducts(prev => [
        ...prev,
        {
          id: `item-${Date.now()}-${prev.length}`,
          name: productName,
          price: parseFloat(productPrice),
          quantity: parseInt(productQuantity) || 1,
          value: parseFloat(productPrice) * (parseInt(productQuantity) || 1),
          description: ''
        }
      ]);
      setProductName('');
      setProductPrice('');
      setProductQuantity(1);
    }
  };

  const handleRemoveProduct = (index) => {
    setProducts(prev => prev.filter((_, i) => i !== index));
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

  const calculateTotalValue = () => {
    return products.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateSavings = () => {
    const total = calculateTotalValue();
    const price = parseFloat(formData.price) || 0;
    if (total > 0 && price > 0 && total > price) {
      return Math.round(((total - price) / total) * 100);
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.title || !formData.price) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      setLoading(false);
      return;
    }

    if (products.length === 0) {
      toast.error('يجب إضافة منتج واحد على الأقل');
      setLoading(false);
      return;
    }

    // ✅ استخدام رقم فقط للمعرف لضمان التوافق
    const boxData = {
      ...formData,
      id: isEditing ? id : Date.now(), // تغيير هنا: استخدام رقم بدلاً من نص
      image: mainImage || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=80',
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : calculateTotalValue(),
      items: products,
      rating: isEditing ? undefined : 0,
      reviews: isEditing ? undefined : 0,
      savings: calculateSavings(),
      createdAt: isEditing ? undefined : new Date().toISOString().split('T')[0]
    };

    if (isEditing) {
      updateBox(id, boxData);
      toast.success('تم تعديل البوكس بنجاح');
    } else {
      addBox(boxData);
      toast.success('تم إضافة البوكس بنجاح');
    }
    
    setLoading(false);
    navigate('/admin/boxes');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* زر العودة */}
      <button
        onClick={() => navigate('/admin/boxes')}
        className="mb-4 flex items-center gap-2 text-gray-600 hover:text-[#f78b9b] transition-colors"
      >
        <FaArrowLeft />
        <span>العودة إلى قائمة البوكسات</span>
      </button>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-light text-gray-800">
          {isEditing ? 'تعديل' : 'إضافة'} <span className="font-bold text-[#f78b9b]">البوكس</span>
        </h1>
        <button
          onClick={() => navigate('/admin/boxes')}
          className="px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2"
        >
          <FaTimes size={14} />
          <span>إلغاء</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* قسم الصور */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaImage className="text-[#f78b9b]" />
            صور البوكس
          </h2>

          <div className="grid grid-cols-4 gap-4 mb-4">
            {images.map((img, index) => (
              <div key={index} className="relative group">
                <img
                  src={img}
                  alt={`box-${index}`}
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
            <FaGift className="text-[#f78b9b]" />
            المعلومات الأساسية
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                عنوان البوكس <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="مثال: بوكس الكرز"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                العنوان الفرعي
              </label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="مثال: سحر الكرز"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الأيقونة
              </label>
              <select
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              >
                {iconOptions.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الفئة
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              القصة القصيرة
            </label>
            <input
              type="text"
              name="story"
              value={formData.story}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="قصة قصيرة جذابة..."
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              القصة الكاملة
            </label>
            <textarea
              name="storyFull"
              value={formData.storyFull}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="اكتب القصة التفصيلية للبوكس..."
            />
          </div>
        </div>

        {/* السعر */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaDollarSign className="text-[#f78b9b]" />
            السعر
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                سعر البوكس ($) <span className="text-red-500">*</span>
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
                السعر الأصلي (اختياري)
              </label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الوقت المستغرق
            </label>
            <input
              type="text"
              name="timeNeeded"
              value={formData.timeNeeded}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="مثال: ٢٠ دقيقة يومياً"
            />
          </div>

          <div className="mt-4 flex items-center gap-4">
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

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 rounded border-gray-300 text-[#f78b9b] focus:ring-[#f78b9b]"
              />
              <span className="text-sm text-gray-700">بوكس مميز</span>
            </label>
          </div>
        </div>

        {/* المنتجات داخل البوكس */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaList className="text-[#f78b9b]" />
            المنتجات داخل البوكس <span className="text-red-500">*</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="اسم المنتج"
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <input
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              placeholder="السعر ($)"
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={productQuantity}
                onChange={(e) => setProductQuantity(e.target.value)}
                placeholder="الكمية"
                min="1"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              />
              <button
                type="button"
                onClick={handleAddProduct}
                className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
              >
                <FaPlus size={14} />
              </button>
            </div>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto p-2">
            {products.map((item, index) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{item.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-500">السعر: ${item.price}</span>
                    <span className="text-xs text-gray-500">الكمية: {item.quantity}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveProduct(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash size={14} />
                </button>
              </div>
            ))}
          </div>

          {products.length > 0 && (
            <div className="mt-4 p-4 bg-[#f78b9b]/5 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">إجمالي قيمة المنتجات:</span>
                <span className="text-lg font-bold text-[#f78b9b]">${calculateTotalValue()}</span>
              </div>
              {calculateSavings() > 0 && (
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">نسبة التوفير:</span>
                  <span className="text-sm font-bold text-green-600">{calculateSavings()}%</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* المناسبات */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaTag className="text-[#f78b9b]" />
            المناسبات
          </h2>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={occasionInput}
              onChange={(e) => setOccasionInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddOccasion())}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="أضف مناسبة..."
            />
            <button
              type="button"
              onClick={handleAddOccasion}
              className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
            >
              <FaPlus size={14} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.occasions.map((occasion, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm flex items-center gap-2"
              >
                {occasion}
                <button
                  type="button"
                  onClick={() => handleRemoveOccasion(occasion)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <FaTimes size={10} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* الفوائد */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
            <FaStar className="text-[#f78b9b]" />
            الفوائد
          </h2>

          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={benefitInput}
              onChange={(e) => setBenefitInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddBenefit())}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="أضف فائدة..."
            />
            <button
              type="button"
              onClick={handleAddBenefit}
              className="px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
            >
              <FaPlus size={14} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.benefits.map((benefit, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm flex items-center gap-2"
              >
                {benefit}
                <button
                  type="button"
                  onClick={() => handleRemoveBenefit(benefit)}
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
                <span>{isEditing ? 'تحديث البوكس' : 'حفظ البوكس'}</span>
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/admin/boxes')}
            className="px-6 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBox;