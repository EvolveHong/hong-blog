import axios from 'axios';

// 创建axios实例
const httpClient = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 自动添加Token
httpClient.interceptors.request.use(
  (config) => {
    // 从localStorage获取token
    const token = localStorage.getItem('auth_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // 打印请求信息（开发环境）
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`, {
        params: config.params,
        data: config.data,
        headers: config.headers,
      });
    }
    
    return config;
  },
  (error) => {
    console.error('请求拦截器错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误和Token过期
httpClient.interceptors.response.use(
  (response) => {
    // 打印响应信息（开发环境）
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data,
      });
    }
    
    return response;
  },
  (error) => {
    // 打印错误信息
    console.error(`❌ ${error.config?.method?.toUpperCase()} ${error.config?.url}`, {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    
    // 处理不同的错误状态
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Token过期或无效
          console.warn('认证失败，清除本地认证信息');
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_info');
          
          // 如果不在登录页面，跳转到登录页面
          if (!window.location.pathname.includes('/login')) {
            window.location.href = '/';
          }
          break;
          
        case 403:
          // 权限不足
          console.warn('权限不足');
          break;
          
        case 404:
          // 资源不存在
          console.warn('请求的资源不存在');
          break;
          
        case 500:
          // 服务器错误
          console.error('服务器内部错误');
          break;
          
        default:
          console.error(`HTTP错误 ${status}:`, data?.message || error.message);
      }
      
      // 返回统一的错误格式
      return Promise.reject({
        status,
        message: data?.message || error.message,
        data: data?.data || null,
      });
    }
    
    // 网络错误或其他错误
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        status: 0,
        message: '请求超时，请检查网络连接',
        data: null,
      });
    }
    
    return Promise.reject({
      status: 0,
      message: error.message || '网络错误，请稍后重试',
      data: null,
    });
  }
);

// 工具方法
export const httpUtils = {
  /**
   * GET请求
   */
  get: (url, params = {}, config = {}) => {
    return httpClient.get(url, { params, ...config });
  },
  
  /**
   * POST请求
   */
  post: (url, data = {}, config = {}) => {
    return httpClient.post(url, data, config);
  },
  
  /**
   * PUT请求
   */
  put: (url, data = {}, config = {}) => {
    return httpClient.put(url, data, config);
  },
  
  /**
   * DELETE请求
   */
  delete: (url, config = {}) => {
    return httpClient.delete(url, config);
  },
  
  /**
   * 上传文件
   */
  upload: (url, formData, onProgress = null, config = {}) => {
    return httpClient.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: onProgress,
      ...config,
    });
  },
  
  /**
   * 下载文件
   */
  download: (url, params = {}, filename = null) => {
    return httpClient.get(url, {
      params,
      responseType: 'blob',
    }).then(response => {
      // 创建下载链接
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.href = downloadUrl;
      link.download = filename || 'download';
      
      // 触发下载
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // 清理URL对象
      window.URL.revokeObjectURL(downloadUrl);
    });
  },
};

export default httpClient; 