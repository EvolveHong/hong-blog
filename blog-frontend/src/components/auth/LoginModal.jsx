import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { authApi } from '../../services/authApi';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // 重置表单
  useEffect(() => {
    if (isOpen) {
      setFormData({ username: '', password: '' });
      setErrors({});
      setLoading(false);
      setShowPassword(false);
    }
  }, [isOpen]);

  // 处理输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // 表单验证
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名或邮箱';
    }

    if (!formData.password) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6位';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理登录提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const response = await authApi.login({
        username: formData.username.trim(),
        password: formData.password
      });

      if (response.success) {
        // 登录成功，更新认证状态
        login(response.data.token, response.data.user);
        onClose();
        // 可以添加成功提示
        console.log('登录成功:', response.data.user);
      } else {
        // 登录失败，显示错误信息
        setErrors({
          submit: response.message || '登录失败，请重试'
        });
      }
    } catch (error) {
      console.error('登录失败:', error);
      setErrors({
        submit: error.message || '网络错误，请重试'
      });
    } finally {
      setLoading(false);
    }
  };

  // 处理模态框背景点击
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // 处理键盘事件
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="login-modal">
        {/* 头部 */}
        <div className="modal-header">
          <h2 className="modal-title">登录</h2>
          <button 
            className="close-btn" 
            onClick={onClose}
            aria-label="关闭"
          >
            ✕
          </button>
        </div>

        {/* 表单 */}
        <form className="login-form" onSubmit={handleSubmit}>
          {/* 用户名/邮箱输入 */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              用户名或邮箱
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="请输入用户名或邮箱"
              className={`form-input ${errors.username ? 'error' : ''}`}
              disabled={loading}
              autoComplete="username"
            />
            {errors.username && (
              <div className="error-message">
                <i className="error-icon">⚠</i>
                {errors.username}
              </div>
            )}
          </div>

          {/* 密码输入 */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              密码
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="请输入密码"
                className={`form-input ${errors.password ? 'error' : ''}`}
                disabled={loading}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {errors.password && (
              <div className="error-message">
                <i className="error-icon">⚠</i>
                {errors.password}
              </div>
            )}
          </div>

          {/* 提交错误 */}
          {errors.submit && (
            <div className="error-message submit-error">
              <i className="error-icon">⚠</i>
              {errors.submit}
            </div>
          )}

          {/* 登录按钮 */}
          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-text">
                <span className="spinner"></span>
                登录中...
              </span>
            ) : (
              '登录'
            )}
          </button>

          {/* 忘记密码 */}
          <div className="form-footer">
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                // TODO: 实现忘记密码功能
                console.log('忘记密码功能待实现');
              }}
            >
              忘记密码？
            </button>
          </div>
        </form>

        {/* 注册链接 */}
        <div className="modal-footer">
          <span className="footer-text">还没有账号？</span>
          <button
            className="switch-btn"
            onClick={onSwitchToRegister}
          >
            立即注册
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal; 