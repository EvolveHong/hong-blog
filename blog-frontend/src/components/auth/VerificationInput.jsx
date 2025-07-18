import React, { useState, useEffect } from 'react';
import { authApi } from '../../services/authApi';
import './VerificationInput.css';

const VerificationInput = ({ 
  email, 
  type = 'REGISTER', 
  onCodeChange, 
  value = '',
  error = '',
  className = '' 
}) => {
  const [sending, setSending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [sendError, setSendError] = useState('');

  // 倒计时效果
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // 发送验证码
  const handleSendCode = async () => {
    if (!email || !email.trim()) {
      setSendError('请先输入邮箱地址');
      return;
    }

    // 邮箱格式验证
    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(email)) {
      setSendError('请输入有效的邮箱地址');
      return;
    }

    if (countdown > 0) {
      setSendError(`请等待 ${countdown} 秒后重试`);
      return;
    }

    setSending(true);
    setSendError('');

    try {
      const response = await authApi.sendVerificationCode({
        email: email.trim(),
        type: type
      });

      if (response.success) {
        setCountdown(60); // 60秒倒计时
        setSendError('');
        // 可以添加成功提示
        console.log('验证码发送成功:', response.message);
      } else {
        setSendError(response.message || '发送失败，请重试');
      }
    } catch (error) {
      console.error('发送验证码失败:', error);
      setSendError(error.message || '网络错误，请重试');
    } finally {
      setSending(false);
    }
  };

  // 处理验证码输入
  const handleCodeChange = (e) => {
    const code = e.target.value.replace(/\D/g, '').slice(0, 6); // 只允许数字，最多6位
    onCodeChange && onCodeChange(code);
  };

  return (
    <div className={`verification-input ${className}`}>
      <div className="verification-group">
        <div className="code-input-wrapper">
          <input
            type="text"
            value={value}
            onChange={handleCodeChange}
            placeholder="请输入6位验证码"
            className={`code-input ${error ? 'error' : ''}`}
            maxLength="6"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={handleSendCode}
            disabled={sending || countdown > 0 || !email}
            className="send-code-btn"
          >
            {sending ? (
              <span className="loading">发送中...</span>
            ) : countdown > 0 ? (
              <span className="countdown">{countdown}s</span>
            ) : (
              '发送验证码'
            )}
          </button>
        </div>
        
        {/* 错误信息 */}
        {(error || sendError) && (
          <div className="error-message">
            <i className="error-icon">⚠</i>
            {error || sendError}
          </div>
        )}
        
        {/* 提示信息 */}
        {!error && !sendError && countdown > 0 && (
          <div className="success-message">
            <i className="success-icon">✓</i>
            验证码已发送到您的邮箱，请查收
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationInput; 