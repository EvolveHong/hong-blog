import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dock, DockIcon } from './magicui/dock';
import { Icons } from './icons';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from './auth/LoginModal';
import RegisterModal from './auth/RegisterModal';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const location = useLocation();
  
  const navItems = [
    { name: '首页', href: '/', type: 'route' },
    { name: '博客', href: '/blog', type: 'route' },
    { name: '关于我', href: '/about', type: 'route' },
  ];

  // 认证相关处理函数
  const handleLogin = () => {
    setShowLoginModal(true);
    setShowUserMenu(false);
  };

  const handleRegister = () => {
    setShowRegisterModal(true);
    setShowUserMenu(false);
  };

  const handleSwitchToRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  // 点击外部关闭用户菜单
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/5' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* 左侧：Logo + 导航菜单 */}
            <div className="flex items-center space-x-6 pl-2">
              {/* Logo */}
              <Link 
                to="/" 
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 flex-shrink-0"
              >
                HongBlog
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-baseline space-x-5">
                {navItems.map((item) => 
                  item.type === 'route' ? (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors duration-200 relative group"
                    >
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors duration-200 relative group"
                    >
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  )
                )}
              </div>
            </div>

            {/* 右侧：Dock - 平衡位置与动画空间 */}
            <div className="hidden md:flex justify-end w-96">
              <div className="flex justify-end w-full pr-6">
                <div className="w-72 flex justify-center">
                  <Dock className="bg-transparent border-none shadow-none backdrop-blur-none">
                    {/* 认证相关图标 */}
                    {user ? (
                      // 已登录：显示用户头像
                      <DockIcon>
                        <div className="user-menu-container relative">
                          <button
                            onClick={toggleUserMenu}
                            className="p-2 text-gray-600 hover:text-purple-600 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110 flex items-center space-x-2"
                            title={`${user.username}`}
                          >
                            {user.avatarUrl ? (
                              <img 
                                src={user.avatarUrl} 
                                alt={user.username}
                                className="w-6 h-6 rounded-full"
                              />
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                                {user.username.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </button>
                          
                          {/* 用户下拉菜单 */}
                          {showUserMenu && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-xl py-2 z-50">
                              <div className="px-4 py-2 border-b border-gray-200/50">
                                <p className="text-sm font-medium text-gray-900">{user.username}</p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                              </div>
                              <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                              >
                                退出登录
                              </button>
                            </div>
                          )}
                        </div>
                      </DockIcon>
                    ) : (
                      // 未登录：显示登录注册按钮
                      <>
                        <DockIcon>
                          <button
                            onClick={handleLogin}
                            className="p-2 text-gray-600 hover:text-purple-600 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110"
                            title="登录"
                          >
                            <Icons.user className="w-5 h-5" />
                          </button>
                        </DockIcon>
                        
                        <DockIcon>
                          <button
                            onClick={handleRegister}
                            className="p-2 text-gray-600 hover:text-green-600 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110"
                            title="注册"
                          >
                            <Icons.userPlus className="w-5 h-5" />
                          </button>
                        </DockIcon>
                      </>
                    )}
                    
                    <DockIcon>
                      <a
                        href="https://github.com/your-username"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-600 hover:text-gray-900 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110"
                        title="GitHub"
                      >
                        <Icons.github className="w-5 h-5" />
                      </a>
                    </DockIcon>
                    
                    <DockIcon>
                      <a
                        href="mailto:your-email@example.com"
                        className="p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110"
                        title="邮件"
                      >
                        <Icons.email className="w-5 h-5" />
                      </a>
                    </DockIcon>
                    
                    <DockIcon>
                      <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="p-2 text-gray-600 hover:text-purple-600 transition-all duration-300 rounded-full hover:bg-white/20 hover:shadow-lg hover:scale-110"
                        title="主题切换"
                      >
                        {isDarkMode ? (
                          <Icons.sun className="w-5 h-5" />
                        ) : (
                          <Icons.moon className="w-5 h-5" />
                        )}
                      </button>
                    </DockIcon>
                  </Dock>
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors duration-200"
              >
                <span className="text-xl">{isMobileMenuOpen ? '✕' : '☰'}</span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-4 pt-4 pb-6 space-y-2 mt-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl">
                {navItems.map((item) => 
                  item.type === 'route' ? (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-700 hover:text-purple-600 block px-3 py-3 text-base font-medium transition-all duration-200 rounded-xl hover:bg-white/20"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-700 hover:text-purple-600 block px-3 py-3 text-base font-medium transition-all duration-200 rounded-xl hover:bg-white/20"
                    >
                      {item.name}
                    </a>
                  )
                )}
                
                {/* Mobile 认证按钮 */}
                {user ? (
                  <div className="border-t border-white/20 mt-4 pt-4">
                    <div className="px-3 py-2 mb-2">
                      <p className="text-sm font-medium text-gray-900">{user.username}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
                    >
                      退出登录
                    </button>
                  </div>
                ) : (
                  <div className="border-t border-white/20 mt-4 pt-4 space-y-2">
                    <button
                      onClick={handleLogin}
                      className="w-full text-left px-3 py-3 text-base font-medium text-purple-600 hover:bg-white/20 rounded-xl transition-all duration-200"
                    >
                      登录
                    </button>
                    <button
                      onClick={handleRegister}
                      className="w-full text-left px-3 py-3 text-base font-medium text-green-600 hover:bg-white/20 rounded-xl transition-all duration-200"
                    >
                      注册
                    </button>
                  </div>
                )}
                
                {/* Mobile actions */}
                <div className="flex items-center justify-center space-x-6 px-3 py-4 border-t border-white/20 mt-4 pt-4">
                  <a
                    href="https://github.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 text-gray-600 hover:text-gray-900 transition-all duration-300 rounded-xl hover:bg-white/30 hover:scale-110"
                    title="GitHub"
                  >
                    <Icons.github className="w-6 h-6" />
                  </a>
                  
                  <a
                    href="mailto:your-email@example.com"
                    className="p-3 text-gray-600 hover:text-blue-600 transition-all duration-300 rounded-xl hover:bg-white/30 hover:scale-110"
                    title="邮件"
                  >
                    <Icons.email className="w-6 h-6" />
                  </a>
                  
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 rounded-xl hover:bg-white/30 hover:scale-110"
                    title="主题切换"
                  >
                    {isDarkMode ? (
                      <Icons.sun className="w-6 h-6" />
                    ) : (
                      <Icons.moon className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 认证模态框 */}
      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={handleSwitchToRegister}
      />
      
      <RegisterModal 
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  );
};

export default Navbar; 