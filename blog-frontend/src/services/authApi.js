import { httpUtils } from './httpClient';

/**
 * 认证相关API服务
 */
export const authApi = {
  /**
   * 发送邮箱验证码
   * @param {Object} data - { email, type }
   * @returns {Promise}
   */
  sendCode: async (data) => {
    try {
      const response = await httpUtils.post('/api/auth/send-code', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 用户注册
   * @param {Object} data - { username, email, password, confirmPassword, code }
   * @returns {Promise}
   */
  register: async (data) => {
    try {
      const response = await httpUtils.post('/api/auth/register', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 用户登录
   * @param {Object} data - { account, password, rememberMe }
   * @returns {Promise}
   */
  login: async (data) => {
    try {
      const response = await httpUtils.post('/api/auth/login', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 获取当前用户信息
   * @returns {Promise}
   */
  getCurrentUser: async () => {
    try {
      const response = await httpUtils.get('/api/auth/profile');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 更新用户信息
   * @param {Object} data - 用户信息
   * @returns {Promise}
   */
  updateUserInfo: async (data) => {
    try {
      const response = await httpUtils.put('/api/auth/profile', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 检查用户名是否可用
   * @param {string} username - 用户名
   * @returns {Promise}
   */
  checkUsernameAvailable: async (username) => {
    try {
      const response = await httpUtils.get('/api/auth/check-username', { username });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 检查邮箱是否可用
   * @param {string} email - 邮箱
   * @returns {Promise}
   */
  checkEmailAvailable: async (email) => {
    try {
      const response = await httpUtils.get('/api/auth/check-email', { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 退出登录
   * @returns {Promise}
   */
  logout: async () => {
    try {
      const response = await httpUtils.post('/api/auth/logout');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * 刷新Token
   * @returns {Promise}
   */
  refreshToken: async () => {
    try {
      const response = await httpUtils.post('/api/auth/refresh');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

/**
 * 表单验证工具
 */
export const authValidation = {
  /**
   * 验证用户名
   * @param {string} username 
   * @returns {Object} { valid, message }
   */
  validateUsername: (username) => {
    if (!username || username.trim().length === 0) {
      return { valid: false, message: '用户名不能为空' };
    }
    
    if (username.length < 3) {
      return { valid: false, message: '用户名至少需要3个字符' };
    }
    
    if (username.length > 20) {
      return { valid: false, message: '用户名不能超过20个字符' };
    }
    
    if (!/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(username)) {
      return { valid: false, message: '用户名只能包含字母、数字、下划线和中文' };
    }
    
    return { valid: true, message: '' };
  },

  /**
   * 验证邮箱
   * @param {string} email 
   * @returns {Object} { valid, message }
   */
  validateEmail: (email) => {
    if (!email || email.trim().length === 0) {
      return { valid: false, message: '邮箱不能为空' };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { valid: false, message: '邮箱格式不正确' };
    }
    
    return { valid: true, message: '' };
  },

  /**
   * 验证密码
   * @param {string} password 
   * @returns {Object} { valid, message, strength }
   */
  validatePassword: (password) => {
    if (!password || password.length === 0) {
      return { valid: false, message: '密码不能为空', strength: 'weak' };
    }
    
    if (password.length < 8) {
      return { valid: false, message: '密码至少需要8个字符', strength: 'weak' };
    }
    
    if (password.length > 50) {
      return { valid: false, message: '密码不能超过50个字符', strength: 'weak' };
    }
    
    // 检查密码强度
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>?]/.test(password);
    
    if (!hasLetter || !hasDigit) {
      return { valid: false, message: '密码必须包含字母和数字', strength: 'weak' };
    }
    
    let strength = 'medium';
    if (hasSpecial && password.length >= 12) {
      strength = 'strong';
    }
    
    return { valid: true, message: '', strength };
  },

  /**
   * 验证确认密码
   * @param {string} password 
   * @param {string} confirmPassword 
   * @returns {Object} { valid, message }
   */
  validateConfirmPassword: (password, confirmPassword) => {
    if (!confirmPassword || confirmPassword.length === 0) {
      return { valid: false, message: '请确认密码' };
    }
    
    if (password !== confirmPassword) {
      return { valid: false, message: '两次输入的密码不一致' };
    }
    
    return { valid: true, message: '' };
  },

  /**
   * 验证验证码
   * @param {string} code 
   * @returns {Object} { valid, message }
   */
  validateCode: (code) => {
    if (!code || code.trim().length === 0) {
      return { valid: false, message: '验证码不能为空' };
    }
    
    if (!/^\d{6}$/.test(code)) {
      return { valid: false, message: '验证码必须是6位数字' };
    }
    
    return { valid: true, message: '' };
  },
};

export default authApi; 