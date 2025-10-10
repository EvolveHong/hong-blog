import { useState, useEffect, lazy, Suspense } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
const Particles = lazy(() => import('@/components/magicui/particles').then(m => ({ default: m.Particles })));
import { blogApi } from '../services/blogApi';
import { toggleLike } from '../services/likeApi';
import { useAuth } from '../contexts/AuthContext';
import { Icons } from '../components/icons';
import Pagination from '../components/Pagination';

const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation(); // 获取navigation state
  const { user, isAuthenticated, openLoginModal } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null); // null表示"全部"
  const [pagination, setPagination] = useState({
    current: 1,
    size: 10,
    total: 0,
    totalPages: 0
  });

  // 从URL获取当前页码
  const currentPage = parseInt(searchParams.get('page')) || 1;

  // 获取文章列表
  const fetchPosts = async (page = currentPage, categoryId = selectedCategoryId) => {
    try {
      setLoading(true);
      const requestParams = {
        current: page,
        size: 10
      };

      // 如果选择了分类，添加categoryId参数
      if (categoryId !== null) {
        requestParams.categoryId = categoryId;
      }

      const response = await blogApi.getPosts(requestParams);
      if (response.code === 200) {
        setPosts(response.data.records || []);
        
        setPagination({
          current: response.data.current || page,
          size: response.data.size || 10,
          total: response.data.total || 0,
          totalPages: response.data.pages || 0
        });
      }
      setError(null);
    } catch (error) {
      console.error('获取文章列表失败:', error);
      setError('获取文章列表失败，请稍后重试');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  // 获取分类列表
  const fetchCategories = async () => {
    try {
      const response = await blogApi.getCategories();
      if (response.code === 200) {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error('获取分类列表失败:', error);
    }
  };

  // 初始化数据 - 根据URL参数加载对应页面
  useEffect(() => {
    // 同时获取文章列表和分类列表
    Promise.all([
      fetchPosts(currentPage),
      fetchCategories()
    ]);
    
    // 更新页面标题
    if (currentPage === 1) {
      document.title = '技术博客 - HongBlog';
    } else {
      document.title = `技术博客 - 第${currentPage}页 - HongBlog`;
    }
    
    // 清理函数
    return () => {
      document.title = 'HongBlog';
    };
  }, [currentPage]);

  // 处理从文章详情返回时的滚动位置恢复
  useEffect(() => {
    if (!loading && location.state?.scrollTop !== undefined) {
      // 延迟一下确保页面渲染完成
      setTimeout(() => {
        window.scrollTo(0, location.state.scrollTop);
      }, 100);
    }
  }, [loading, location.state]);

  // 处理文章点击 - 跳转到文章详情页
  const handlePostClick = (post) => {
    navigate(`/blog/post/${post.id}`, {
      state: { 
        fromPage: currentPage,
        fromScrollTop: window.pageYOffset 
      }
    });
  };

  // 处理文章点赞
  const handlePostLike = async (e, post) => {
    e.stopPropagation(); // 阻止事件冒泡，避免触发文章点击
    
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }

    try {
      const response = await toggleLike({
        userId: user.id,
        targetType: 1, // 1表示文章
        targetId: post.id
      });

      if (response.code === 200) {
        // 更新本地状态
        setPosts(prevPosts => 
          prevPosts.map(p => 
            p.id === post.id 
              ? { 
                  ...p, 
                  isLiked: response.data.isLiked,
                  likeCount: response.data.likeCount 
                }
              : p
          )
        );
      }
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  // 处理分类点击
  const handleCategoryClick = (categoryId) => {
    if (categoryId === selectedCategoryId) return; // 如果点击的是当前选中的分类，不做处理
    
    setSelectedCategoryId(categoryId);
    // 重置到第一页并重新获取文章
    fetchPosts(1, categoryId);
    
    // 更新URL参数
    setSearchParams({}); // 重置到第一页
    
    // 平滑滚动到页面顶部
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  // 处理页码变更 - 更新URL参数
  const handlePageChange = (page) => {
    if (page === pagination.current) return;
    
    // 更新URL参数
    if (page === 1) {
      setSearchParams({});  // 第一页不显示page参数
    } else {
      setSearchParams({ page: page.toString() });
    }
    
    // 平滑滚动到页面顶部
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  // 加载状态
  if (loading && posts.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-16 relative">
          <Particles
            className="fixed inset-0 pointer-events-none"
            quantity={300}
            ease={80}
            color="#3b82f6"
            refresh
          />
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">正在加载博客内容...</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // 错误状态
  if (error && posts.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-16 relative">
          <Particles
            className="fixed inset-0 pointer-events-none"
            quantity={300}
            ease={80}
            color="#3b82f6"
            refresh
          />
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="text-red-400 text-6xl mb-4">⚠️</div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">加载失败</h3>
              <p className="text-gray-500 mb-4">{error}</p>
              <button 
                onClick={() => {
                  setError(null);
                  fetchPosts(currentPage);
                }}
                                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                重试
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-16 relative">
        {/* 粒子背景效果 */}
        <Suspense fallback={null}>
          <Particles
            className="fixed inset-0 pointer-events-none"
            quantity={300}
            ease={80}
            color="#3b82f6"
            refresh
          />
        </Suspense>
        
        {/* 博客头部 */}
        <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">技术博客</h1>
            <p className="text-xl text-gray-600">分享技术心得 · 记录成长历程</p>
          </div>
        </div>

        {/* 博客内容 */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex gap-8">
              {/* 左侧分类列表 */}
              <div className="w-72 flex-shrink-0">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 p-6 sticky top-24">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Icons.folder className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">文章分类</h3>
                  </div>
                  
                  <div className="space-y-1">
                    {/* 全部选项 */}
                    <button
                      onClick={() => handleCategoryClick(null)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 group ${
                        selectedCategoryId === null
                          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-medium shadow-sm border border-blue-200'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                            selectedCategoryId === null ? 'bg-blue-500' : 'bg-gray-400 group-hover:bg-gray-600'
                          }`} />
                          <span className="flex items-center gap-2">
                            <Icons.grid3x3 className="w-4 h-4" />
                            全部
                          </span>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                          selectedCategoryId === null 
                            ? 'bg-blue-100 text-blue-600' 
                            : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-600'
                        }`}>
                          {pagination.total}
                        </div>
                      </div>
                    </button>
                    
                    {/* 分类列表 */}
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryClick(category.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 group ${
                          selectedCategoryId === category.id
                            ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-medium shadow-sm border border-blue-200'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                              selectedCategoryId === category.id ? 'bg-blue-500' : 'bg-gray-400 group-hover:bg-gray-600'
                            }`} />
                            <span className="flex items-center gap-2">
                              <Icons.folder className="w-4 h-4" />
                              {category.name}
                            </span>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                            selectedCategoryId === category.id 
                              ? 'bg-blue-100 text-blue-600' 
                              : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-600'
                          }`}>
                            {category.postCount}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  {/* 底部装饰 */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-center text-xs text-gray-400">
                      <Icons.sparkles className="w-3 h-3 mr-1" />
                      共 {categories.length} 个分类
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 右侧文章列表 */}
              <div className="flex-1">
                {/* 文章列表页面 */}
                <div className="space-y-6 relative">
              {/* 页面切换时的加载遮罩 */}
              {loading && posts.length > 0 && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-20 rounded-lg">
                  <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-lg shadow-lg">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span className="text-gray-700 font-medium">正在加载新页面...</span>
                  </div>
                </div>
              )}
              
              {/* 文章列表 */}
              {posts.map(post => (
                <article
                  key={post.id}
                  className={`bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden ${
                    post.isTop ? 'border-l-4 border-red-500' : ''
                  }`}
                  onClick={() => handlePostClick(post)}
                >
                  <div className="flex">
                    {/* 封面图片 */}
                    {post.coverImage && (
                      <div className="flex-shrink-0 w-48 overflow-hidden">
                        <img 
                          src={post.coverImage} 
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                    )}
                    
                    {/* 文章内容 */}
                    <div className={`flex-1 p-6 ${post.coverImage ? '' : 'pl-6'} flex flex-col justify-between min-h-[144px]`}>
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                            <span>📅 {post.publishTime}</span>
                            <span>·</span>
                            <span>📁 {post.categoryName || '默认分类'}</span>
                            <span>·</span>
                            <span>🕒 创建：{post.createdTime}</span>
                          </div>
                          {post.isTop && (
                            <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full font-medium">
                              📌 置顶
                            </span>
                          )}
                        </div>
                        
                        <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors duration-200">
                          {post.title}
                        </h2>
                        
                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                          {post.summary || post.content?.slice(0, 200) + '...'}
                        </p>
                      </div>
                      
                      <div>
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map(tag => (
                              <span
                                key={tag.id}
                                className="px-2 py-1 text-xs rounded-full"
                                style={{ 
                                  backgroundColor: tag.color + '15', 
                                  color: tag.color,
                                  border: `1px solid ${tag.color}30`
                                }}
                              >
                                {tag.name}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                            <span>👁️ {post.viewCount || 0}</span>
                            <button 
                              onClick={(e) => handlePostLike(e, post)}
                              className={`flex items-center gap-1 hover:scale-110 transition-transform duration-200 ${
                                post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-400'
                              }`}
                            >
                              <Icons.heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                              {post.likeCount || 0}
                            </button>
                            <span>💬 {post.commentCount || 0}</span>
                            <span>🔗 {post.shareCount || 0}</span>
                            {post.updateTime !== post.publishTime && (
                              <span className="text-xs text-orange-500">✏️ 文章于 {post.updateTime} 更新</span>
                            )}
                          </div>
                          <span className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                            阅读全文 →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
              
              {/* 页码导航 */}
              <Pagination
                current={pagination.current}
                total={pagination.total}
                pageSize={pagination.size}
                totalPages={pagination.totalPages}
                onChange={handlePageChange}
                loading={loading}
                showQuickJumper={true}
                showTotal={true}
              />
                </div>
                
                {/* 空状态 */}
                {posts.length === 0 && !loading && (
                  <div className="text-center py-16">
                    <div className="text-gray-400 text-6xl mb-4">📝</div>
                    <h3 className="text-xl font-medium text-gray-500 mb-2">暂无文章</h3>
                    <p className="text-gray-400">还没有发布任何文章</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog; 