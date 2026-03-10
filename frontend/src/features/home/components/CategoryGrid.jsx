import { Link } from "react-router-dom";
import LilyIcon from '../../../core/components/ui/LilyIcon';

const CategoryGrid = () => {
  const categories = [
    {
      id: 1,
      title: "Masks",
      arabicTitle: "الأقنعة",
      image: "src/assets/home/mask.jpg",
      items: "15+ منتج",
      problem: "تعبتِ من الهالات السوداء والانتفاخ؟",
      solution: "أقنعتنا بخلاصات طبيعية ترطب بعمق وتنعش بشرتك",
      color: "#FFB6C1",
      categoryId: "skincare",
    },
    {
      id: 2,
      title: "Makeup Tools",
      arabicTitle: "أدوات المكياج",
      image: "src/assets/home/makeup.jpg",
      items: "20+ منتج",
      problem: "تبحثين عن أدوات مكياج احترافية؟",
      solution: "فرشنا من ألياف فائقة النعومة لا تؤذي البشرة",
      color: "#FFDAB9",
      categoryId: "tools",
    },
    {
      id: 3,
      title: "Skincare",
      arabicTitle: "العناية بالبشرة",
      image: "src/assets/home/skin.jpg",
      items: "25+ منتج",
      problem: "بشرتك تحتاج عناية خاصة؟",
      solution: "مجموعة متكاملة من منتجات العناية لبشرة صحية",
      color: "#FFB6C1",
      categoryId: "skincare",
    },
  ];

  const themedBoxes = [
    {
      id: "cherry",
      title: "Cherry Set",
      arabicTitle: "طقم الكرز",
      image: "src/assets/products/cherry.jpg",
      icon: "🍒",
      problem: "تحبين رائحة الكرز المنعشة؟",
      solution: "مجموعة متكاملة من منتجات العناية بنكهة الكرز",
      color: "#FFB6C1",
      badge: "عالي الجودة"
    },
    {
      id: "teddy",
      title: "Teddy Bear Box",
      arabicTitle: "بوكس الدبدوب",
      image: "src/assets/products/teddy.png",
      icon: "🧸",
      problem: "تبحثين عن هدية حلوة؟",
      solution: "بوكس الدبدوب مع منتجات العناية المفضلة",
      color: "#FFB6C1",
      badge: "عالي الجودة"
    },
    {
      id: "strawberry",
      title: "Strawberry Set",
      arabicTitle: "طقم الفراولة",
      image: "src/assets/products/strawberry.jpg",
      icon: "🍓",
      problem: "بشرتك تحتاج انتعاش؟",
      solution: "منتجات الفراولة الغنية بفيتامين C لتفتيح البشرة",
      color: "#FFDAB9",
      badge: "عالي الجودة"
    }
  ];

  // دالة للتمرير إلى أعلى الصفحة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section className="bg-white relative overflow-hidden">
      {/* خلفية ناعمة */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#FFB6C1]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#FFDAB9]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-2 lg:px-12 relative z-10">
        {/* عنوان القسم */}
        <div className="text-center mb-10">
          <LilyIcon className="w-10 h-10 text-[#FFB6C1] mx-auto mb-4" />
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-3">
            تسوقي حسب <span className="font-bold text-[#FFB6C1]">الفئة</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            اكتشفي مجموعتنا المختارة بعناية لجميع احتياجات جمالك
          </p>
          <div className="w-20 h-0.5 bg-[#FFB6C1]/30 mx-auto mt-2"></div>
        </div>

        {/* بطاقات الفئات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {categories.map((cat) => (
            <div key={cat.id} className="group">
              <Link 
                to={`/products?category=${cat.categoryId}`} 
                className="block"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  {/* صورة الفئة */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                    {/* شارة الجودة */}
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#FFB6C1] text-xs px-3 py-1.5 rounded-full shadow-md">
                      ⭐ عالي الجودة
                    </span>

                    {/* عدد المنتجات */}
                    <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-gray-700 text-sm px-4 py-2 rounded-full border-2 border-[#FFB6C1] shadow-md">
                      {cat.items}
                    </span>
                  </div>

                  {/* محتوى البطاقة */}
                  <div className="p-4">
                    <h3 className="text-3xl font-serif text-gray-800 mb-1 text-center">
                      {cat.arabicTitle}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3 text-center">
                      {cat.title}
                    </p>

                    <div className="space-y-2 mb-3">
                      <div className="bg-gray-100 p-2 rounded-xl">
                        <p className="text-s text-[#FFB6C1] mb-1">المشكلة:</p>
                        <p className="text-sm text-gray-600">{cat.problem}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-xl">
                        <p className="text-s text-[#FFDAB9] mb-1">الحل:</p>
                        <p className="text-sm text-gray-600">{cat.solution}</p>
                      </div>
                    </div>

                    <div className="block w-full bg-[#FFB6C1] text-white text-center py-3 rounded-xl hover:bg-[#FFDAB9] transition-colors duration-300 font-medium">
                      تصفح المنتجات
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* قسم البوكسات الجاهزة */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            <LilyIcon className="w-11 h-11 text-[#FFB6C1]/20 absolute -top-7 -right-7" />
            <LilyIcon className="w-10 h-10 text-[#FFB6C1] mx-auto mb-2" />
          </div>
          <h3 className="text-4xl lg:text-5xl font-light text-gray-900 mb-3">
            البوكسات{" "}
            <span className="font-bold bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] bg-clip-text text-transparent">
              الجاهزة
            </span>
          </h3>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            بوكسات منسقة خصيصاً لكِ لإطلالة متكاملة
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {themedBoxes.map((box, index) => (
            <div
              key={box.id}
              className="group relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* بطاقة البوكس */}
              <div
                className="relative bg-white rounded-3xl overflow-visible
                      shadow-[0_8px_30px_rgba(0,0,0,0.03)] 
                      hover:shadow-[0_25px_40px_rgba(255,182,193,0.2)] 
                      hover:-translate-y-2
                      transition-all duration-400
                      border border-gray-100"
              >
                {/* صورة البوكس */}
                <div className="relative aspect-square overflow-visible bg-gray-100">
                  <img
                    src={box.image}
                    alt={box.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                  {/* شارة الجودة */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="bg-white/95 backdrop-blur-sm text-[#FFB6C1] text-xs px-3 py-1.5 rounded-full shadow-lg border border-[#FFB6C1]/20 font-medium">
                      ⭐ {box.badge}
                    </span>
                  </div>

                  {/* الأيقونة تطفو فوق الكرت */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -top-10 z-50">
                    <div className="relative">
                      {/* دائرة متدرجة كبيرة */}
                      <div className="w-15 h-15 bg-gradient-to-br from-[#FFB6C1] to-[#FFDAB9] rounded-[50%] shadow-2xl flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 border-4 border-white">
                        <span className="text-4xl filter drop-shadow-lg">
                          {box.icon}
                        </span>
                      </div>
                      {/* ظل متحرك */}
                      <div className="absolute inset-0 bg-[#FFB6C1]/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 -z-10"></div>
                      {/* نقاط زخرفية */}
                      <div className="absolute -top-2 -right-2 w-3 h-3 bg-white rounded-full shadow-lg z-50"></div>
                      <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-white rounded-full shadow-lg z-50"></div>
                    </div>
                  </div>
                </div>

                {/* محتوى البطاقة */}
                <div className="p-4 pt-2 text-center">
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">
                    {box.title}
                  </h4>
                  <p className="text-[#FFB6C1] text-sm mb-1 pb-2 border-b border-[#FFB6C1]/10">
                    {box.arabicTitle}
                  </p>

                  {/* المشكلة والحل */}
                  <div className="space-y-3 mb-2">
                    <div className="flex items-start gap-3 bg-[#FFB6C1]/5 p-2 rounded-xl text-right">
                      <span className="text-[#FFB6C1] text-lg shrink-0">
                        {box.icon}
                      </span>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {box.problem}
                      </p>
                    </div>
                    <div className="flex items-start gap-2 bg-[#FFDAB9]/5 p-3 rounded-xl text-right">
                      <span className="text-[#FFDAB9] text-lg shrink-0">
                        ✨
                      </span>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {box.solution}
                      </p>
                    </div>
                  </div>

                  {/* زر اكتشفي البوكس */}
                  <Link
                    to="/boxes"
                    className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-l from-[#FFB6C1] to-[#FFDAB9] text-white py-3 px-4 rounded-xl text-sm font-medium shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group/btn"
                  >
                    <span>اكتشفي البوكس</span>
                    <svg
                      className="w-5 h-5 transform rotate-360 group-hover/btn:-translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* زر صممي بوكسك المخصص - مع scrollToTop */}
        <div className="text-center mt-12">
          <Link
            to="/custom-box"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#FFB6C1] to-[#FFDAB9] text-white rounded-full font-medium hover:shadow-lg hover:shadow-[#FFB6C1]/30 transition-all hover:scale-105 mb-3"
          >
            <span>صممي بوكسك المخصص</span>
            <svg
              className="w-4 h-4 transform rotate-180 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;