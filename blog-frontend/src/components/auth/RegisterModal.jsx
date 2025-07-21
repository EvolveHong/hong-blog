import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { authApi } from '../../services/authApi';
import VerificationInput from './VerificationInput';
import './RegisterModal.css';

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const { login } = useAuth();
  const [step, setStep] = useState(1); // 1: 注册信息, 2: 验证码验证
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    verificationCode: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 重置表单
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        verificationCode: ''
      });
      setErrors({});
      setLoading(false);
      setShowPassword(false);
      setShowConfirmPassword(false);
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

  // 处理验证码输入
  const handleVerificationCodeChange = (code) => {
    setFormData(prev => ({
      ...prev,
      verificationCode: code
    }));
    
    if (errors.verificationCode) {
      setErrors(prev => ({
        ...prev,
        verificationCode: ''
      }));
    }
  };

  // 表单验证 - 第一步
  const validateStep1 = () => {
    const newErrors = {};

    // 用户名验证
    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名';
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名至少3位';
    } else if (formData.username.length > 20) {
      newErrors.username = '用户名最多20位';
    } else if (!/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(formData.username)) {
      newErrors.username = '用户名只能包含字母、数字、下划线或中文';
    }

    // 邮箱验证
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    // 密码验证
    if (!formData.password) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6位';
    } else if (formData.password.length > 50) {
      newErrors.password = '密码最多50位';
    }

    // 确认密码验证
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认密码';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 表单验证 - 第二步
  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.verificationCode) {
      newErrors.verificationCode = '请输入验证码';
    } else if (formData.verificationCode.length !== 6) {
      newErrors.verificationCode = '验证码必须是6位数字';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理下一步
  const handleNextStep = async () => {
    if (!validateStep1()) {
      return;
    }

    setLoading(true);
    try {
      // 检查用户名和邮箱是否已存在
      const checkResponse = await authApi.checkAvailability({
        username: formData.username.trim(),
        email: formData.email.trim()
      });

      if (!checkResponse.success) {
        setErrors({ submit: checkResponse.message });
        return;
      }

      // 验证通过，进入验证码步骤
      setStep(2);
      setErrors({});
    } catch (error) {
      console.error('检查可用性失败:', error);
      setErrors({ submit: error.message || '网络错误，请重试' });
    } finally {
      setLoading(false);
    }
  };

  // 处理注册提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (step === 1) {
      handleNextStep();
      return;
    }

    if (!validateStep2()) {
      return;
    }

    setLoading(true);
    
    try {
      const response = await authApi.register({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        code: formData.verificationCode
      });

      if (response.success) {
        // 注册成功，自动登录
        login(response.data); // 只传 response.data
        onClose();
        console.log('注册成功:', response.data.userInfo);
      } else {
        setErrors({
          submit: response.message || '注册失败，请重试'
        });
      }
    } catch (error) {
      console.error('注册失败:', error);
      setErrors({
        submit: error.message || '网络错误，请重试'
      });
    } finally {
      setLoading(false);
    }
  };

  // 返回上一步
  const handlePrevStep = () => {
    setStep(1);
    setErrors({});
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
      <div className="register-modal">
        {/* 头部 */}
        <div className="modal-header">
          <div className="header-content">
            {step === 2 && (
              <button 
                className="back-btn" 
                onClick={handlePrevStep}
                disabled={loading}
                aria-label="返回上一步"
              >
                ←
              </button>
            )}
            <h2 className="modal-title">
              {step === 1 ? '注册' : '验证邮箱'}
            </h2>
          </div>
          <button 
            className="close-btn" 
            onClick={onClose}
            aria-label="关闭"
          >
            ✕
          </button>
        </div>

        {/* 进度指示器 */}
        <div className="progress-indicator">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">填写信息</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">验证邮箱</span>
          </div>
        </div>

        {/* 表单 */}
        <form className="register-form" onSubmit={handleSubmit}>
          {step === 1 ? (
            // 第一步：注册信息
            <>
              {/* 用户名输入 */}
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  用户名
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="请输入用户名"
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

              {/* 邮箱输入 */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  邮箱
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="请输入邮箱地址"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  disabled={loading}
                  autoComplete="email"
                />
                {errors.email && (
                  <div className="error-message">
                    <i className="error-icon">⚠</i>
                    {errors.email}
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
                    placeholder="请输入密码（至少6位）"
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    disabled={loading}
                    autoComplete="new-password"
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

              {/* 确认密码输入 */}
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  确认密码
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="请再次输入密码"
                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                    disabled={loading}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? '隐藏密码' : '显示密码'}
                  >
                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div className="error-message">
                    <i className="error-icon">⚠</i>
                    {errors.confirmPassword}
                  </div>
                )}
              </div>
            </>
          ) : (
            // 第二步：验证码验证
            <>
              <div className="verification-step">
                <div className="verification-info">
                  <p className="verification-text">
                    {/* 只在验证码已发送后显示邮箱提示，否则显示引导语 */}
                    <strong>{formData.email}</strong>
                  </p>
                  <p className="verification-hint">
                    请点击下方按钮发送验证码到您的邮箱，收到后输入6位数字验证码
                  </p>
                </div>
                <VerificationInput
                  email={formData.email}
                  type="REGISTER"
                  onCodeChange={handleVerificationCodeChange}
                  value={formData.verificationCode}
                  error={errors.verificationCode}
                />
              </div>
            </>
          )}

          {/* 提交错误 */}
          {errors.submit && (
            <div className="error-message submit-error">
              <i className="error-icon">⚠</i>
              {errors.submit}
            </div>
          )}

          {/* 提交按钮 */}
          <button
            type="submit"
            className="register-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-text">
                <span className="spinner"></span>
                {step === 1 ? '检查中...' : '注册中...'}
              </span>
            ) : (
              step === 1 ? '下一步' : '完成注册'
            )}
          </button>
        </form>

        {/* 登录链接 */}
        {step === 1 && (
          <div className="modal-footer">
            <span className="footer-text">已有账号？</span>
            <button
              className="switch-btn"
              onClick={onSwitchToLogin}
            >
              立即登录
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterModal; 