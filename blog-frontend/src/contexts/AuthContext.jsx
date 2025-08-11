import { createContext, useContext, useState, useEffect } from 'react';
import LoginModal from '../components/auth/LoginModal';
import RegisterModal from '../components/auth/RegisterModal';

// 创建认证上下文
const AuthContext = createContext(null);

// 自定义Hook，用于获取认证上下文
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth必须在AuthProvider内部使用');
  }
  return context;
};

// 认证状态管理器
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // 从localStorage获取token
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedToken = localStorage.getItem('auth_token');
        const savedUser = localStorage.getItem('user_info');
        
        if (savedToken && savedUser) {
          const userInfo = JSON.parse(savedUser);
          setToken(savedToken);
          setUser(userInfo);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('初始化认证状态失败:', error);
        // 清除可能损坏的数据
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_info');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // 登录函数
  const login = (authData) => {
    try {
      const { token: newToken, userInfo } = authData;
      
      // 保存到状态
      setToken(newToken);
      setUser(userInfo);
      setIsAuthenticated(true);
      
      // 保存到localStorage
      localStorage.setItem('auth_token', newToken);
      localStorage.setItem('user_info', JSON.stringify(userInfo));
      
      console.log('用户登录成功:', userInfo.username);
    } catch (error) {
      console.error('登录状态保存失败:', error);
      throw error;
    }
  };

  // 注册函数（复用登录逻辑）
  const register = (authData) => {
    login(authData);
  };

  // 退出登录函数
  const logout = () => {
    try {
      // 清除状态
      setToken(null);
      setUser(null);
      setIsAuthenticated(false);
      
      // 清除localStorage
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_info');
      
      console.log('用户已退出登录');
    } catch (error) {
      console.error('退出登录失败:', error);
    }
  };

  // 更新用户信息
  const updateUser = (newUserInfo) => {
    try {
      setUser(newUserInfo);
      localStorage.setItem('user_info', JSON.stringify(newUserInfo));
      console.log('用户信息已更新');
    } catch (error) {
      console.error('更新用户信息失败:', error);
      throw error;
    }
  };

  // 检查token是否有效（简单的过期检查）
  const isTokenValid = () => {
    if (!token) return false;
    
    try {
      // JWT token的简单解析（仅用于检查过期时间）
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      return payload.exp > currentTime;
    } catch (error) {
      console.error('Token验证失败:', error);
      return false;
    }
  };

  // 获取认证头
  const getAuthHeader = () => {
    return token ? `Bearer ${token}` : null;
  };

  // 检查用户是否有特定权限（扩展功能）
  const hasPermission = (permission) => {
    // 暂时返回true，后续可扩展权限系统
    return isAuthenticated;
  };

  // 模态框控制函数
  const openLoginModal = () => setShowLoginModal(true);
  const closeLoginModal = () => setShowLoginModal(false);
  const openRegisterModal = () => setShowRegisterModal(true);
  const closeRegisterModal = () => setShowRegisterModal(false);

  // 上下文值
  const value = {
    // 状态
    user,
    token,
    loading,
    isAuthenticated,
    showLoginModal,
    showRegisterModal,
    
    // 方法
    login,
    register,
    logout,
    updateUser,
    isTokenValid,
    getAuthHeader,
    hasPermission,
    openLoginModal,
    closeLoginModal,
    openRegisterModal,
    closeRegisterModal,
    
    // 便捷属性
    userId: user?.id,
    username: user?.username,
    email: user?.email,
    avatarUrl: user?.avatarUrl,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {showLoginModal && (
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={closeLoginModal}
          onSwitchToRegister={() => {
            closeLoginModal();
            openRegisterModal();
          }}
        />
      )}
      {showRegisterModal && (
        <RegisterModal 
          isOpen={showRegisterModal} 
          onClose={closeRegisterModal}
          onSwitchToLogin={() => {
            closeRegisterModal();
            openLoginModal();
          }}
        />
      )}
    </AuthContext.Provider>
  );
};

export default AuthContext;