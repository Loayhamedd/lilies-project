import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const FloatingButtons = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };
    
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const whatsappNumber = "963984887615";

  return (
    <div className="fixed bottom-6 left-6 flex flex-col space-y-4 z-50">
      {/* زر الواتساب */}
      <a 
        href={`https://wa.me/${whatsappNumber}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg 
                   flex items-center justify-center
                   hover:bg-[#128C7E] transition-all duration-300 
                   hover:scale-110 hover:rotate-6
                   animate-pulse hover:animate-none
                   border-2 border-white"
        aria-label="WhatsApp"
      >
        <FaWhatsapp size={24} />
      </a>
      
      {/* زر الإنستغرام */}
      <a 
        href="https://www.instagram.com/lile._.es/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcaf45] 
                   text-white rounded-full shadow-lg 
                   flex items-center justify-center
                   hover:scale-110 hover:rotate-6 transition-all duration-300
                   border-2 border-white"
        aria-label="Instagram"
      >
        <FaInstagram size={24} />
      </a>

      {/* زر العودة للأعلى */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="w-14 h-14 bg-white text-[#FFB6C1] rounded-full shadow-lg 
                     flex items-center justify-center
                     hover:bg-[#FFB6C1] hover:text-white transition-all duration-300
                     border-2 border-[#FFB6C1] hover:scale-110 hover:rotate-12"
          aria-label="Scroll to top"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg"  
            width="22" 
            height="22" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </button>
      )}
    </div>
  );
};

export default FloatingButtons;