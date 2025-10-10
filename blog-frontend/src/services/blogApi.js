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
  },

  // 获取父评论分页
  getParentComments: async ({ postId, cursor, limit }) => {
    const params = { postId, cursor, limit };
    const response = await httpUtils.get('/api/comments/parents', params);
    return response.data;
  },

  // 获取子评论（平铺所有子孙评论）
  getReplies: async ({ parentId, cursor, limit }) => {
    const params = { parentId, cursor, limit };
    const response = await httpUtils.get('/api/comments/replies', params);
    return response.data;
  },

  // 发表评论
  addComment: async ({ postId, parentId, content }) => {
    const response = await httpUtils.post('/api/comments', { postId, parentId, content });
    return response.data;
  },

  // 删除评论
  deleteComment: async (commentId) => {
    const response = await httpUtils.post('/api/comments/delete', commentId);
    return response.data;
  },

  // 获取分类列表
  getCategories: async () => {
    const response = await httpUtils.get('/api/categories/list');
    return response.data;
  },
};