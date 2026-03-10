import { useState, useEffect } from 'react';
import { 
  FaUser, FaEnvelope, FaPhone, FaShoppingBag, 
  FaDollarSign, FaCalendarAlt, FaSearch, FaFilter,
  FaEye, FaBan, FaTrash, FaCheck, FaTimes
} from 'react-icons/fa';
import DataTable from '../../admin/components/common/DataTable';
import StatusBadge from '../../admin/components/common/StatusBadge';
import ConfirmModal from '../../admin/components/common/ConfirmModal';
import { users } from '../../admin/data/mockData';
import { toast } from 'react-toastify';

const Users = () => {
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setUserList(users);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredUsers = userList.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    setUserList(userList.filter(u => u.id !== id));
    toast.success('تم حذف المستخدم بنجاح');
    setShowDeleteModal(false);
  };

  const handleToggleStatus = (user) => {
    const newStatus = user.status === 'active' ? 'blocked' : 'active';
    setUserList(userList.map(u => 
      u.id === user.id ? { ...u, status: newStatus } : u
    ));
    toast.success(`تم ${newStatus === 'active' ? 'تفعيل' : 'حظر'} المستخدم بنجاح`);
  };

  const columns = [
    {
      header: 'المستخدم',
      field: 'avatar',
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <img src={value} alt={row.name} className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="font-medium text-gray-800">{row.name}</p>
            <p className="text-xs text-gray-400">ID: {row.id}</p>
          </div>
        </div>
      )
    },
    {
      header: 'معلومات الاتصال',
      field: 'email',
      render: (value, row) => (
        <div>
          <p className="text-sm text-gray-600 flex items-center gap-1">
            <FaEnvelope size={12} className="text-gray-400" />
            {value}
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
            <FaPhone size={12} className="text-gray-400" />
            {row.phone}
          </p>
        </div>
      )
    },
    {
      header: 'الطلبات',
      field: 'ordersCount',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <FaShoppingBag className="text-[#f78b9b]" size={14} />
          <span className="font-medium">{value}</span>
          <span className="text-xs text-gray-400">(${row.totalSpent})</span>
        </div>
      )
    },
    {
      header: 'تاريخ التسجيل',
      field: 'joined',
      render: (value) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <FaCalendarAlt size={12} className="text-gray-400" />
          {value}
        </div>
      )
    },
    {
      header: 'آخر طلب',
      field: 'lastOrder',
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
      render: (value) => <StatusBadge status={value} type="user" />
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light text-gray-800">
          إدارة <span className="font-bold text-[#f78b9b]">المستخدمين</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          إجمالي المستخدمين: {userList.length}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <FaCheck className="text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">نشط</p>
              <p className="text-xl font-bold text-gray-800">
                {userList.filter(u => u.status === 'active').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center">
              <FaTimes className="text-yellow-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">غير نشط</p>
              <p className="text-xl font-bold text-gray-800">
                {userList.filter(u => u.status === 'inactive').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <FaBan className="text-red-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">محظور</p>
              <p className="text-xl font-bold text-gray-800">
                {userList.filter(u => u.status === 'blocked').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
              <FaDollarSign className="text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">إجمالي المشتريات</p>
              <p className="text-xl font-bold text-gray-800">
                ${userList.reduce((sum, u) => sum + u.totalSpent, 0)}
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
              placeholder="ابحث بالاسم أو البريد الإلكتروني..."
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
              <option value="active">نشط</option>
              <option value="inactive">غير نشط</option>
              <option value="blocked">محظور</option>
            </select>
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredUsers}
        loading={loading}
        actions={[
          {
            icon: <FaEye size={14} />,
            label: 'عرض التفاصيل',
            onClick: (row) => {
              setSelectedUser(row);
              setShowUserDetails(true);
            },
            className: 'text-blue-500 hover:bg-blue-50'
          },
          {
            icon: row => row.status === 'active' ? <FaBan size={14} /> : <FaCheck size={14} />,
            label: row => row.status === 'active' ? 'حظر' : 'تفعيل',
            onClick: (row) => handleToggleStatus(row),
            className: (row) => row.status === 'active' 
              ? 'text-orange-500 hover:bg-orange-50' 
              : 'text-green-500 hover:bg-green-50'
          },
          {
            icon: <FaTrash size={14} />,
            label: 'حذف',
            onClick: (row) => {
              setUserToDelete(row);
              setShowDeleteModal(true);
            },
            className: 'text-red-500 hover:bg-red-50'
          }
        ]}
      />

      {showUserDetails && selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-medium text-gray-800">تفاصيل المستخدم</h3>
              <button onClick={() => setShowUserDetails(false)} className="text-gray-400 hover:text-gray-600">
                <FaTimes size={20} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <img src={selectedUser.avatar} alt={selectedUser.name} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h4 className="text-lg font-medium text-gray-800">{selectedUser.name}</h4>
                <StatusBadge status={selectedUser.status} type="user" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800">{selectedUser.email}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">رقم الجوال</p>
                <p className="text-sm text-gray-800">{selectedUser.phone}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">تاريخ التسجيل</p>
                <p className="text-sm text-gray-800">{selectedUser.joined}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">آخر طلب</p>
                <p className="text-sm text-gray-800">{selectedUser.lastOrder}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">عدد الطلبات</p>
                <p className="text-sm text-gray-800">{selectedUser.ordersCount}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">إجمالي المشتريات</p>
                <p className="text-sm font-bold text-[#f78b9b]">${selectedUser.totalSpent}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => handleDelete(userToDelete.id)}
        title="حذف المستخدم"
        message={`هل أنت متأكد من حذف المستخدم "${userToDelete?.name}"؟`}
        type="danger"
      />
    </div>
  );
};

export default Users;