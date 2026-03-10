import { Link } from 'react-router-dom';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // توليد النجوم للتقييم
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-400">★</span>);
    }
    if (hasHalf) {
      stars.push(<span key="half" className="text-yellow-400">½</span>);
    }
    const remaining = 5 - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* جعل البطاقة بالكامل قابلة للنقر */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-56 overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          
          {/* شارة الخصم */}
          {product.oldPrice && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              خصم {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-3">
        <Link to={`/product/${product.id}`} className="block">
          <span className="text-[10px] text-[#f78b9b] uppercase tracking-wider">
            {product.brand}
          </span>
          <h3 className="text-sm font-medium text-gray-800 mt-1 mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        {/* التقييم */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5 text-sm">
            {renderStars(product.rating || 4.5)}
          </div>
          <span className="text-xs text-gray-400">({product.reviews || 0})</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-gray-900">
              {product.price} ₪
            </span>
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through">
                {product.oldPrice} ₪
              </span>
            )}
          </div>
          
          <button 
            onClick={() => {
              setIsAdded(true);
              setTimeout(() => setIsAdded(false), 2000);
            }}
            className="w-8 h-8 bg-[#f78b9b]/10 rounded-full flex items-center justify-center hover:bg-[#f78b9b] hover:text-white transition-all group"
          >
            {isAdded ? (
              <span className="text-green-600 text-xs">✓</span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="text-[#f78b9b] group-hover:text-white"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z"
                />
                <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;