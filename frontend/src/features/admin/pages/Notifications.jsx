import { useState, useEffect } from 'react';
import { 
  FaBell, FaShoppingCart, FaStar, FaExclamationTriangle,
  FaUser, FaTag, FaCheck, FaTrash, FaCheckDouble,
  FaFilter, FaCalendarAlt
} from 'react-icons/fa';
import { notifications } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const Notifications = () => {
  const [notificationList, setNotificationList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTimeout(() => {
      setNotificationList(notifications);
      setLoading(false);
    }, 1000);
  }, []);

  const getIcon = (type) => {
    switch(type) {
      case 'order':
        return <FaShoppingCart className="text-blue-500" />;
      case 'review':
        return <FaStar className="text-yellow-500" />;
      case 'stock':
        return <FaExclamationTriangle className="text-red-500" />;
      case 'user':
        return <FaUser className="text-green-500" />;
      case 'coupon':
        return <FaTag className="text-purple-500" />;
      default:
        return <FaBell className="text-gray-500" />;
    }
  };

  const getTypeText = (type) => {
    switch(type) {
      case 'order': return 'طلب جديد';
      case 'review': return 'تقييم جديد';
      case 'stock': return 'تنبيه مخزون';
      case 'user': return 'مستخدم جديد';
      case 'coupon': return 'كوبون';
      default: return 'إشعار';
    }
  };

  const markAsRead = (id) => {
    setNotificationList(notificationList.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotificationList(notificationList.map(n => ({ ...n, read: true })));
    toast.success('تم تعليم جميع الإشعارات كمقروءة');
  };

  const deleteNotification = (id) => {
    setNotificationList(notificationList.filter(n => n.id !== id));
    toast.success('تم حذف الإشعار');
  };

  const deleteAllRead = () => {
    setNotificationList(notificationList.filter(n => !n.read));
    toast.success('تم حذف جميع الإشعارات المقروءة');
  };

  const filteredNotifications = notificationList.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const unreadCount = notificationList.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light text-gray-800">
            <span className="font-bold text-[#f78b9b]">الإشعارات</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            لديك {unreadCount} إشعار غير مقروء
          </p>
        </div>

        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2"
            >
              <FaCheckDouble size={14} />
              <span>تعليم الكل كمقروء</span>
            </button>
          )}
          
          <button
            onClick={deleteAllRead}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-red-50 hover:text-red-500 transition-all flex items-center gap-2"
          >
            <FaTrash size={14} />
            <span>حذف المقروءة</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex items-center gap-4">
          <FaFilter className="text-gray-400" size={16} />
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                filter === 'all'
                  ? 'bg-[#f78b9b] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                filter === 'unread'
                  ? 'bg-[#f78b9b] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              غير مقروء
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                filter === 'read'
                  ? 'bg-[#f78b9b] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              مقروء
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 border-4 border-[#f78b9b] border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 hover:bg-gray-50 transition-colors ${
                  !notif.read ? 'bg-[#f78b9b]/5' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    !notif.read ? 'bg-[#f78b9b]/10' : 'bg-gray-100'
                  }`}>
                    {getIcon(notif.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-gray-800">{notif.text}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <FaCalendarAlt size={10} />
                            {notif.time}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            !notif.read ? 'bg-[#f78b9b]/10 text-[#f78b9b]' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {getTypeText(notif.type)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {!notif.read && (
                          <button
                            onClick={() => markAsRead(notif.id)}
                            className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors"
                            title="تعليم كمقروء"
                          >
                            <FaCheck size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notif.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="حذف"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {!notif.read && (
                    <span className="w-2 h-2 bg-[#f78b9b] rounded-full mt-2"></span>
                  )}
                </div>
              </div>
            ))}

            {filteredNotifications.length === 0 && (
              <div className="p-8 text-center">
                <FaBell className="text-4xl text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400">لا توجد إشعارات</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>إجمالي الإشعارات: {notificationList.length}</span>
          <span>غير مقروء: {unreadCount}</span>
          <span>مقروء: {notificationList.length - unreadCount}</span>
        </div>
      </div>
    </div>
  );
};

export default Notifications;