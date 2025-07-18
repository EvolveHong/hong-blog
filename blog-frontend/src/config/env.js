// 环境配置管理
const getBaseUrl = () => {
  // 优先使用环境变量配置的URL
  if (import.meta.env.VITE_SITE_URL) {
    return import.meta.env.VITE_SITE_URL;
  }
  
  // 开发环境自动检测
  if (import.meta.env.DEV) {
    return window.location.origin;
  }
  
  // 生产环境默认配置
  if (import.meta.env.PROD) {
    // 这里可以设置你的生产域名
    return 'https://hongblog.com';
  }
  
  // 备选方案
  return window.location.origin;
};

// 导出配置
export const config = {
  // 网站基础URL
  baseUrl: getBaseUrl(),
  
  // API基础URL
  apiUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  
  // 网站信息
  siteName: 'HongBlog',
  siteDescription: '分享技术心得，记录成长历程，探索前沿技术'
};

export default config; 