import httpClient from './httpClient';

export const toggleLike = async (data) => {
  const response = await httpClient.post('/api/likes/toggle', data);
  return response.data;
};

// 导出likeApi对象，保持向后兼容性
export const likeApi = {
  toggleLike
};