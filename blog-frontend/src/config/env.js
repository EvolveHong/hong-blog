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
  
  // 生产环境 - 使用当前域名，避免硬编码IP
  if (import.meta.env.PROD) {
    return window.location.origin; // 使用当前访问的域名
  }
  
  // 备选方案
  return window.location.origin;
};

// 导出配置
export const config = {
  // 网站基础URL
  baseUrl: getBaseUrl(),
  
  // API基础URL - 生产环境使用空字符串，因为各个API调用中已经包含了/api前缀
  apiUrl: import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? '' : 'http://localhost:8080'),
  
  // 网站信息
  siteName: 'HongBlog',
  siteDescription: '分享技术心得，记录成长历程，探索前沿技术'
};

// 调试信息 - 开发环境显示配置信息
if (import.meta.env.DEV) {
  console.log('🔧 环境配置信息:', {
    mode: import.meta.env.MODE,
    dev: import.meta.env.DEV,
    prod: import.meta.env.PROD,
    viteSiteUrl: import.meta.env.VITE_SITE_URL,
    viteApiBaseUrl: import.meta.env.VITE_API_BASE_URL,
    baseUrl: config.baseUrl,
    apiUrl: config.apiUrl,
  });
}

export default config; 