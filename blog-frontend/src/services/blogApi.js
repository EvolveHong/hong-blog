// 博客相关API服务
import { httpUtils } from './httpClient';

export const blogApi = {
  // 获取文章列表
  getPosts: async (params = {}) => {
    const response = await httpUtils.get('/api/posts', params);
    return response.data;
  },

  // 获取文章详情
  getPostDetail: async (id) => {
    const response = await httpUtils.get(`/api/posts/${id}`);
    return response.data;
  }
}; 