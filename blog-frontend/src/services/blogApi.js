// 博客相关API服务
import { config } from '../config/env';

const API_BASE_URL = config.apiUrl;

// 通用API请求函数
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API请求失败:', error);
    throw error;
  }
};

// 博客API服务
export const blogApi = {
  // 获取文章列表
  getPosts: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    if (params.current) queryParams.append('current', params.current);
    if (params.size) queryParams.append('size', params.size);
    
    // 固定使用置顶优先排序
    queryParams.append('sort', 'top_and_time_desc');
    
    const url = `/posts${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await apiRequest(url);
  },

  // 获取文章详情
  getPostDetail: async (id) => {
    return await apiRequest(`/posts/${id}`);
  }
};

export default blogApi; 