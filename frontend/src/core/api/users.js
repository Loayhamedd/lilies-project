// إدارة المستخدمين (للأدمن فقط)
import api from './axios';

const formatUser = (user) => {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    phone: user.phone || '',
    address: user.address || '',
    avatar: user.avatar?.url ? `http://localhost:1337${user.avatar.url}` : null,
    role: user.role?.name || 'Authenticated',
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

// جلب جميع المستخدمين (للأدمن)
export const getAllUsers = async () => {
  try {
    const { data } = await api.get('/users?populate=*');
    return {
      data: data.map(formatUser),
      success: true
    };
  } catch (error) {
    return {
      data: [],
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب المستخدمين'
    };
  }
};

// جلب مستخدم واحد (للأدمن)
export const getUser = async (id) => {
  try {
    const { data } = await api.get(`/users/${id}?populate=*`);
    return {
      data: formatUser(data),
      success: true
    };
  } catch (error) {
    return {
      data: null,
      success: false,
      error: error.response?.data?.error?.message || 'فشل جلب المستخدم'
    };
  }
};

// تحديث مستخدم (للأدمن)
export const updateUser = async (id, userData) => {
  try {
    const { data } = await api.put(`/users/${id}`, userData);
    return {
      data: formatUser(data),
      success: true
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.error?.message || 'فشل تحديث المستخدم'
    };
  }
};

// حذف مستخدم (للأدمن)
export const deleteUser = async (id) => {
  try {
    await api.delete(`/users/${id}`);
    return { success