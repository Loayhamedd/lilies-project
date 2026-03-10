import { useState, useEffect } from 'react';
import { 
  FaStar, FaStarHalfAlt, FaRegStar, FaUser,
  FaCalendarAlt, FaCheck, FaTimes, FaTrash,
  FaEye, FaReply, FaSearch, FaFilter
} from 'react-icons/fa';
import DataTable from '../../admin/components/common/DataTable';
import StatusBadge from '../../admin/components/common/StatusBadge';
import ConfirmModal from '../../admin/components/common/ConfirmModal';
import { reviews } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const Reviews = () => {
  const [reviewList, setReviewList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setReviewList(reviews);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredReviews = reviewList.filter(review => {
    const matchesSearch = review.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || review.status === selectedStatus;
    const matchesRating = selectedRating === 'all' || review.rating === parseInt(selectedRating);
    return matchesSearch && matchesStatus && matchesRating;
  });

  const handleDelete = (id) => {
    setReviewList(reviewList.filter(r => r.id !== id));
    toast.success('تم حذف التقييم بنجاح');
    setShowDeleteModal(false);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setReviewList(reviewList.map(r => 
      r.id === id ? { ...r, status: newStatus } : r
    ));
    toast.success(`تم تحديث حالة التقييم`);
  };

  const handleReply = () => {
    if (replyText.trim()) {
      toast.success('تم إرسال الرد بنجاح');
      setReplyText('');
      setShowReplyModal(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-400 text-xs" />);
    }
    if (hasHalf) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 text-xs" />);
    }
    const remaining = 5 - stars.length;
    for (let i = 0; i < remaining; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400 text-xs" />);
    }
    return stars;
  };

  const columns = [
    {
      header: 'المنتج',
      field: 'product',
      render: (value) => (
        <span className="font-medium text-gray-800">{value}</span>
      )
    },
    {
      header: 'المستخدم',
      field: 'userName',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <img src={row.avatar} alt={value} className="w-6 h-6 rounded-full" />
          <span>{value}</span>
        </div>
      )
    },
    {
      header: 'التقييم',
      field: 'rating',
      render: (value) => (
        <div className="flex items-center gap-1">
          {renderStars(value)}
          <span className="text-xs text-gray-400 mr-1">{value}/5</span>
        </div>
      )
    },
    {
      header: 'التعليق',
      field: 'comment',
      render: (value) => (
        <p className="text-sm text-gray-600 line-clamp-2 max-w-xs">{value}</p>
      )
    },
    {
      header: 'التاريخ',
      field: 'date',
      render: (value) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <FaCalendarAlt size={12} className="text-gray-400" />
          {value}
        </div>
      )
    },
    {
      header: 'الحالة',
      field: 'status',
      render: (value) => <StatusBadge status={value} type="review" />
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light text-gray-800">
          إدارة <span className="font-bold text-[#f78b9b]">التقييمات</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          إجمالي التقييمات: {reviewList.length}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <FaCheck className="text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">مقبول</p>
              <p className="text-xl font-bold text-gray-800">
                {reviewList.filter(r => r.status === 'approved').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center">
              <FaEye className="text-yellow-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">قيد المراجعة</p>
              <p className="text-xl font-bold text-gray-800">
                {reviewList.filter(r => r.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <FaTimes className="text-red-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">مزعج</p>
              <p className="text-xl font-bold text-gray-800">
                {reviewList.filter(r => r.status === 'spam').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
              <FaStar className="text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">متوسط التقييم</p>
              <p className="text-xl font-bold text-gray-800">
                {(reviewList.reduce((sum, r) => sum + r.rating, 0) / reviewList.length).toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالمنتج أو اسم المستخدم..."
              className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
          
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" size={16} />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">جميع الحالات</option>
              <option value="approved">مقبول</option>
              <option value="pending">قيد المراجعة</option>
              <option value="spam">مزعج</option>
            </select>

            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
            >
              <option value="all">جميع التقييمات</option>
              <option value="5">5 نجوم</option>
              <option value="4">4 نجوم</option>
              <option value="3">3 نجوم</option>
              <option value="2">2 نجوم</option>
              <option value="1">نجمة واحدة</option>
            </select>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredReviews}
        loading={loading}
        actions={[
          {
            icon: <FaCheck size={14} />,
            label: 'قبول',
            onClick: (row) => handleUpdateStatus(row.id, 'approved'),
            className: 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaEye size={14} />,
            label: 'قيد المراجعة',
            onClick: (row) => handleUpdateStatus(row.id, 'pending'),
            className: 'text-yellow-500 hover:bg-yellow-50'
          },
          {
            icon: <FaTimes size={14} />,
            label: 'رفض',
            onClick: (row) => handleUpdateStatus(row.id, 'spam'),
            className: 'text-red-500 hover:bg-red-50'
          },
          {
            icon: <FaReply size={14} />,
            label: 'رد',
            onClick: (row) => {
              setSelectedReview(row);
              setShowReplyModal(true);
            },
            className: 'text-blue-500 hover:bg-blue-50'
          },
          {
            icon: <FaTrash size={14} />,
            label: 'حذف',
            onClick: (row) => {
              setReviewToDelete(row);
              setShowDeleteModal(true);
            },
            className: 'text-gray-500 hover:bg-gray-50'
          }
        ]}
      />

      {showReplyModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full mx-4 shadow-2xl">
            <h3 className="text-xl font-medium text-gray-800 mb-4">الرد على التقييم</h3>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <img src={selectedReview.avatar} alt={selectedReview.userName} className="w-6 h-6 rounded-full" />
                <span className="font-medium text-gray-800">{selectedReview.userName}</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {renderStars(selectedReview.rating)}
              </div>
              <p className="text-sm text-gray-600">{selectedReview.comment}</p>
            </div>

            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows="4"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
              placeholder="اكتب ردك هنا..."
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleReply}
                className="flex-1 px-4 py-2 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all"
              >
                إرسال الرد
              </button>
              <button
                onClick={() => setShowReplyModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDelete(reviewToDelete.id)}
        title="حذف التقييم"
        message="هل أنت متأكد من حذف هذا التقييم؟"
        type="danger"
      />
    </div>
  );
};

export default Reviews;