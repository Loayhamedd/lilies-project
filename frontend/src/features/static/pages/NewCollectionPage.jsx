import LilyIcon from '../../../core/components/ui/LilyIcon';

const NewCollectionPage = () => {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-12 text-center">
        <LilyIcon className="w-16 h-16 text-[#FFB6C1] mx-auto mb-6" />
        <h1 className="text-5xl font-light text-gray-900 mb-4">المجموعة الجديدة</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-12">
          اكتشفي أحدث منتجاتنا المختارة بعناية
        </p>
        <div className="text-gray-400">قريباً...</div>
      </div>
    </div>
  );
};

export default NewCollectionPage;   