import axiosInstance from './axiosInstance';

/* USER */

export const getCurrentUser = async () => {
  const { data } = await axiosInstance.get('/users/me');
  return data;
};

export const changeEmail = async (payload) => {
  const { data } = await axiosInstance.put('/users/change-email', payload);
  return data;
};

export const changePassword = async (payload) => {
  const { data } = await axiosInstance.put('/users/change-password', payload);
  return data;
};
