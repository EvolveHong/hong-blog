import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Particles } from '@/components/magicui/particles';
import { blogApi } from '../services/blogApi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import 'highlight.js/styles/github.css';
import { useAuth } from '../contexts/AuthContext';
import { Icons } from '../components/icons';
import { toggleLike } from '../services/likeApi';

// 评论输入框组件
function CommentInput({ postId, parentId, onSuccess, onCancel, placeholder = '说点什么吧...' }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!content.trim()) {
      setError('请输入评论内容');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await blogApi.addComment({
        postId,
        parentId,
        content: content.trim()
      });

      if (response.code === 200) {
        setContent('');
        onSuccess && onSuccess();
      } else {
        setError(response.message || '发表评论失败');
      }
    } catch (err) {
      console.error('发表评论失败:', err);
      setError('发表评论失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6 bg-gray-50 p-4 rounded-lg border-2 border-blue-200">
      <textarea
        className="w-full border rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        rows={3}
        placeholder={placeholder}
        value={content}
        onChange={e => setContent(e.target.value)}
        disabled={loading}
        autoFocus
      />
      {error && (
        <div className="text-red-500 text-sm mt-2">{error}</div>
      )}
      <div className="flex justify-end gap-2 mt-2">
        {onCancel && (
          <button
            className="px-4 py-1.5 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-60"
            onClick={onCancel}
            disabled={loading}
          >取消</button>
        )}
        <button
          className="px-5 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
          onClick={handleSubmit}
          disabled={loading || !content.trim()}
        >
          {loading ? '发表中...' : '发表评论'}
        </button>
      </div>
    </div>
  );
}

// 单个评论项组件（支持任意层级回复）
function CommentItem({ comment, isReply = false, postId, onReplySuccess }) {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likeCount || 0);
  const [isLikedState, setIsLikedState] = useState(comment.isLiked || false);
  const { user, isAuthenticated } = useAuth();

  const handleCommentLike = async () => {
  if (!isAuthenticated) return;
  const response = await toggleLike({ userId: user.id, targetType: 2, targetId: comment.id });
  setIsLikedState(response.data.isLiked);
  setLikeCount(response.data.likeCount);
};

  const handleReply = () => {
    setShowReplyInput(true);
  };

  const handleReplySuccess = () => {
    setShowReplyInput(false);
    onReplySuccess && onReplySuccess();
  };

  const handleCancelReply = () => {
    setShowReplyInput(false);
  };

  // 后端DTO提供的是 comment.userId，而非 userInfo.id
  const canDelete = !!user && Number(comment.userId) === Number(user.id);

  const handleDelete = async () => {
    if (!isAuthenticated || !canDelete) return;
    if (!window.confirm('确定删除该评论吗？此操作不可恢复')) return;
    try {
      const res = await blogApi.deleteComment(comment.id);
      if (res.code === 200) {
        onReplySuccess && onReplySuccess();
      } else {
        alert(res.message || '删除评论失败');
      }
    } catch (e) {
      console.error('删除评论失败:', e);
      alert('删除评论失败，请稍后重试');
    }
  };

  return (
    <div 
      className={`mb-2 p-2 rounded relative group ${isReply ? 'bg-gray-50 ml-4' : 'bg-white border-b'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-blue-700">
            {comment.userInfo?.username || '匿名'}
          </span>
          {isReply && comment.replyToUsername && (
            <span className="text-sm text-gray-500">
              回复 <span className="font-medium">{comment.replyToUsername}</span>
            </span>
          )}
          <span className="text-xs text-gray-400">{comment.createdTime}</span>
        </div>
        
        {/* 悬停显示操作按钮（回复 / 删除） */}
        {user && isHovered && (
          <div className="flex items-center gap-2">
            <button
              className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
              onClick={handleReply}
            >
              <Icons.reply className="w-3 h-3" />
              回复
            </button>
            {canDelete && (
              <button
                className="flex items-center gap-1 px-2 py-1 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                onClick={handleDelete}
                title="删除评论"
              >
                <Icons.trash className="w-3 h-3" />
                删除
              </button>
            )}
          </div>
        )}
      </div>
      
      <div className="text-gray-800 mb-2 break-words whitespace-pre-wrap">
        {comment.content}
      </div>
      
      {!isReply && (
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <button onClick={handleCommentLike} className={`flex items-center gap-1 ${isLikedState ? 'text-red-500' : 'text-gray-500'}`}>
            <Icons.thumbsUp className={`w-4 h-4 ${isLikedState ? 'fill-current' : ''}`} />
            {likeCount}
          </button>
          <span>💬 {comment.replyCount} 回复</span>
        </div>
      )}

      {isReply && (
        <button onClick={handleCommentLike} className={`flex items-center gap-1 text-xs ${isLikedState ? 'text-red-500' : 'text-gray-500'}`}>
          <Icons.thumbsUp className={`w-3 h-3 ${isLikedState ? 'fill-current' : ''}`} />
          {likeCount}
        </button>
      )}

      {/* 回复输入框 */}
      {showReplyInput && (
        <div className="mt-3">
          <CommentInput 
            postId={postId}
            parentId={isReply ? comment.parentId : comment.id}
            onSuccess={handleReplySuccess}
            onCancel={handleCancelReply}
            placeholder={`回复 ${comment.userInfo?.username || '匿名'}...`}
          />
        </div>
      )}
    </div>
  );
}

// 子评论平铺列表
function ReplyList({ parentId, postId }) {
  const [replies, setReplies] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const limit = 5; // 设置默认加载数量

  const loadReplies = async (cursor) => {
    setLoading(true);
    setError('');
    
    try {
      const res = await blogApi.getReplies({ parentId, cursor, limit });
      
      if (res.code === 200) {
        if (cursor) {
          // 加载更多
          setReplies(prev => [...prev, ...res.data.list]);
        } else {
          // 首次加载
          setReplies(res.data.list);
        }
        setNextCursor(res.data.next_cursor);
      } else {
        setError(res.message || '加载回复失败');
      }
    } catch (err) {
      console.error('加载回复失败:', err);
      setError('加载回复失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { 
    loadReplies(); 
  }, [parentId]);

  const handleReplySuccess = () => {
    // 重新加载回复列表
    setReplies([]);
    setNextCursor(null);
    loadReplies();
  };

  const handleLoadMore = () => {
    if (nextCursor && nextCursor !== 0) {
      loadReplies(nextCursor);
    }
  };

  return (
    <div className="mt-2">
      {error && (
        <div className="text-red-500 text-sm mb-2 text-center">{error}</div>
      )}
      
      {replies.map(r => (
        <CommentItem 
          key={r.id} 
          comment={r} 
          isReply={true} 
          postId={postId}
          onReplySuccess={handleReplySuccess}
        />
      ))}
      
      {nextCursor !== 0 && (
        <div className="text-center mt-3">
          <button 
                            className="text-blue-600 text-sm px-3 py-1 rounded hover:bg-blue-50 disabled:opacity-60" 
            onClick={handleLoadMore} 
            disabled={loading}
          >
            {loading ? '加载中...' : '查看更多回复'}
          </button>
        </div>
      )}
    </div>
  );
}

// 父评论列表
function ParentCommentList({ postId }) {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refreshFlag, setRefreshFlag] = useState(0);
  const [openReplies, setOpenReplies] = useState({});
  const limit = 10; // 设置默认加载数量

  const loadComments = async (cursor) => {
    setLoading(true);
    setError('');
    
    try {
      const res = await blogApi.getParentComments({ postId, cursor, limit });
      
      if (res.code === 200) {
        if (cursor) {
          // 加载更多
          setComments(prev => [...prev, ...res.data.list]);
        } else {
          // 首次加载
          setComments(res.data.list);
        }
        setNextCursor(res.data.next_cursor);
      } else {
        setError(res.message || '加载评论失败');
      }
    } catch (err) {
      console.error('加载评论失败:', err);
      setError('加载评论失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { 
    setComments([]); 
    setNextCursor(null); 
    setError('');
    loadComments(); 
  }, [postId, refreshFlag]);

  const toggleReplies = (id) => {
    setOpenReplies(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReplySuccess = () => {
    setRefreshFlag(f => f + 1);
  };

  const handleLoadMore = () => {
    if (nextCursor && nextCursor !== 0) {
      loadComments(nextCursor);
    }
  };

  return (
    <div>
      {error && (
        <div className="text-red-500 text-sm mb-4 text-center">{error}</div>
      )}
      
      {comments.length === 0 && !loading && (
        <div className="text-gray-400 text-center my-8">暂无评论，快来抢沙发吧！</div>
      )}
      
      {comments.map(c => (
        <div key={c.id} className="mb-6">
          <CommentItem 
            comment={c} 
            postId={postId}
            onReplySuccess={handleReplySuccess}
          />
          
          {c.replyCount > 0 && (
            <button
                              className="text-blue-600 text-xs mt-2 ml-3"
              onClick={() => toggleReplies(c.id)}
            >
              {openReplies[c.id] ? '收起回复' : `查看${c.replyCount}条回复`}
            </button>
          )}
          {openReplies[c.id] && <ReplyList parentId={c.id} postId={postId} />}
        </div>
      ))}
      
      {nextCursor !== 0 && (
        <div className="text-center mt-6">
          <button 
            className="px-6 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 disabled:opacity-60 transition-colors" 
            onClick={handleLoadMore} 
            disabled={loading}
          >
            {loading ? '加载中...' : '查看更多评论'}
          </button>
        </div>
      )}
    </div>
  );
}

// 评论区主组件
function CommentSection({ postId }) {
  const { isAuthenticated, openLoginModal } = useAuth();
  const [refreshFlag, setRefreshFlag] = useState(0);
  
  if (!isAuthenticated) {
    return (
      <div className="bg-white/80 rounded-lg p-4 text-center text-gray-400 shadow min-h-[120px] flex items-center justify-center">
        请 <span className="text-blue-600 font-bold cursor-pointer" onClick={openLoginModal}>登录</span> 后查看和发布评论
      </div>
    );
  }
  
  return (
    <div className="bg-white/80 rounded-lg p-4 shadow">
      <h2 className="text-xl font-bold text-gray-900 mb-6">评论区</h2>
      <CommentInput postId={postId} onSuccess={() => setRefreshFlag(f => f + 1)} />
      <ParentCommentList postId={postId} key={refreshFlag} />
    </div>
  );
}

const PostDetail = () => {
  const { id } = useParams(); // 从URL获取文章ID
  const navigate = useNavigate();
  const location = useLocation(); // 获取navigation state
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [postLikeCount, setPostLikeCount] = useState(0);
  const [isPostLiked, setIsPostLiked] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [categoryPosts, setCategoryPosts] = useState([]);
  const [categoryPagination, setCategoryPagination] = useState({
    current: 1,
    size: 5,
    total: 0,
    totalPages: 0
  });
  const [categoryLoading, setCategoryLoading] = useState(false);
  const { user, isAuthenticated, openLoginModal } = useAuth();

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

  // 获取分类下的文章列表
  const fetchCategoryPosts = async (categoryId, page = 1) => {
    try {
      setCategoryLoading(true);
      const requestParams = {
        current: page,
        size: 5
      };

      if (categoryId !== null) {
        requestParams.categoryId = categoryId;
      }

      const response = await blogApi.getPosts(requestParams);
      if (response.code === 200) {
        if (page === 1) {
          setCategoryPosts(response.data.records || []);
        } else {
          setCategoryPosts(prev => [...prev, ...(response.data.records || [])]);
        }
        
        setCategoryPagination({
          current: response.data.current || page,
          size: response.data.size || 5,
          total: response.data.total || 0,
          totalPages: response.data.pages || 0
        });
      }
    } catch (error) {
      console.error('获取分类文章列表失败:', error);
    } finally {
      setCategoryLoading(false);
    }
  };

  // 获取文章详情
  const fetchPostDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await blogApi.getPostDetail(id);
      
      if (response.code === 200) {
        setPost(response.data);
        setPostLikeCount(response.data.likeCount || 0);
        setIsPostLiked(response.data.isLiked || false);
        // 更新页面标题
        document.title = `${response.data.title} - 技术博客`;
        
        // 自动选择当前文章的分类并加载相关文章
        if (response.data.categoryId) {
          setSelectedCategoryId(response.data.categoryId);
          fetchCategoryPosts(response.data.categoryId, 1);
        }
      } else {
        setError(response.message || '获取文章详情失败');
      }
    } catch (err) {
      console.error('获取文章详情失败:', err);
      setError('获取文章详情失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载
  useEffect(() => { 
    // 页面进入时滚动到顶部
    window.scrollTo(0, 0);
    
    if (id) {
      fetchPostDetail();
    } else {
      setError('文章ID无效');
      setLoading(false);
    }

    // 获取分类列表
    fetchCategories();

    // 清理函数：组件卸载时恢复页面标题
    return () => {
      document.title = '技术博客';
    };
  }, [id]);

  

  // 处理分类选择
  const handleCategoryClick = (categoryId) => {
    if (categoryId === selectedCategoryId) return;
    
    setSelectedCategoryId(categoryId);
    setCategoryPosts([]);
    fetchCategoryPosts(categoryId, 1);
  };

  // 处理加载更多文章
  const handleLoadMore = () => {
    if (categoryPagination.current < categoryPagination.totalPages) {
      fetchCategoryPosts(selectedCategoryId, categoryPagination.current + 1);
    }
  };

  // 处理文章点击
  const handlePostClick = (postId) => {
    navigate(`/blog/post/${postId}`);
  };

  const handlePostLike = async () => {
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    
    try {
      const response = await toggleLike({ userId: user.id, targetType: 1, targetId: id });
      setIsPostLiked(response.data.isLiked);
      setPostLikeCount(response.data.likeCount);
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  // 返回博客列表
  const handleBackToBlog = () => {
    const fromPage = location.state?.fromPage;
    const fromScrollTop = location.state?.fromScrollTop;
    
    if (fromPage && fromPage > 1) {
      // 返回到指定页码
      navigate(`/blog?page=${fromPage}`, { 
        state: { scrollTop: fromScrollTop } 
      });
    } else {
      // 返回到第一页
      navigate('/blog', { 
        state: { scrollTop: fromScrollTop } 
      });
    }
  };

  // 加载状态
  if (loading) {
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
            <p className="text-gray-600">正在加载文章内容...</p>
          </div>
        </div>
      </div>
      </>
    );
  }

  // 错误状态
  if (error || !post) {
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
            <div className="space-x-4">
              <button 
                onClick={() => fetchPostDetail()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                重试
              </button>
              <button 
                onClick={handleBackToBlog}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
              >
                返回博客
              </button>
            </div>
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
        <Particles
          className="fixed inset-0 pointer-events-none"
          quantity={300}
          ease={80}
          color="#3b82f6"
          refresh
        />
        {/* 主体三栏flex+sticky悬浮布局 */}
        <div className="relative z-10">
          <div className="w-full">
            {/* 左侧悬浮栏 */}
            <div
              className="hidden lg:block"
              style={{ position: 'fixed', left: 0, top: 'calc(4rem + 0.5rem)', width: '24.5%', height: 'fit-content' }}
            >
              <div className="h-full bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Icons.folder className="w-3 h-3 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900">相关文章</h3>
                </div>
                
                <div className="space-y-1 mb-4">
                  {/* 全部选项 */}
                  <button
                    onClick={() => handleCategoryClick(null)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-xs ${
                      selectedCategoryId === null
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-medium shadow-sm border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                          selectedCategoryId === null ? 'bg-blue-500' : 'bg-gray-400'
                        }`} />
                        <Icons.grid3x3 className="w-3 h-3" />
                        <span>全部</span>
                      </div>
                    </div>
                  </button>
                  
                  {/* 分类列表 */}
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-xs ${
                        selectedCategoryId === category.id
                          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-medium shadow-sm border border-blue-200'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                            selectedCategoryId === category.id ? 'bg-blue-500' : 'bg-gray-400'
                          }`} />
                          <Icons.folder className="w-3 h-3" />
                          <span className="truncate">{category.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">({category.postCount})</span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* 文章列表 */}
                {selectedCategoryId !== null && (
                  <div className="border-t border-gray-100 pt-3">
                    <div className="text-xs text-gray-500 mb-2">
                      {categories.find(c => c.id === selectedCategoryId)?.name} 相关文章
                    </div>
                    <div className="space-y-2">
                      {categoryPosts.map(post => (
                        <div
                          key={post.id}
                          onClick={() => handlePostClick(post.id)}
                          className={`p-2 rounded-lg cursor-pointer transition-colors duration-200 border ${
                            post.id === parseInt(id) 
                              ? 'bg-blue-50 border-blue-200 shadow-sm' 
                              : 'border-gray-100 hover:bg-gray-50'
                          }`}
                        >
                          <div className={`text-xs font-medium line-clamp-2 transition-colors duration-200 ${
                            post.id === parseInt(id)
                              ? 'text-blue-700'
                              : 'text-gray-900 hover:text-blue-600'
                          }`}>
                            {post.id === parseInt(id) && (
                              <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                            )}
                            {post.title}
                          </div>
                          <div className={`text-xs mt-1 ${
                            post.id === parseInt(id) ? 'text-blue-500' : 'text-gray-500'
                          }`}>
                            {post.publishTime}
                          </div>
                        </div>
                      ))}
                      
                      {/* 加载更多按钮 */}
                      {categoryPagination.current < categoryPagination.totalPages && (
                        <button
                          onClick={handleLoadMore}
                          disabled={categoryLoading}
                          className="w-full text-xs text-blue-600 hover:text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 disabled:opacity-50"
                        >
                          {categoryLoading ? '加载中...' : '展示更多'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* 中间文章内容栏 */}
            <div style={{ width: '49%', margin: '0.5rem 25.5% 0' }}>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
                <div className="p-4">
                  {/* 返回按钮 */}
                  <button
                    onClick={handleBackToBlog}
                    className="mb-6 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 flex items-center gap-2"
                  >
                    ← 返回文章列表
                  </button>
                  {/* 文章头部信息 */}
                  <div className="mb-8">
                    {/* 封面图片 */}
                    {post.coverImage && (
                      <div className="mb-6">
                        <img 
                          src={post.coverImage} 
                          alt={post.title}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                      </div>
                    )}
                    {/* 时间和统计信息 */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                      <span>📅 发布：{post.publishTime}</span>
                      <span>·</span>
                      <span>🕒 创建：{post.createdTime}</span>
                      <span>·</span>
                      <span>✏️ 更新：{post.updateTime}</span>
                      <span>·</span>
                      <span>👁️ {post.viewCount || 0} 阅读</span>
                      <span>·</span>
                      <button onClick={handlePostLike} className={`flex items-center gap-1 ${isPostLiked ? 'text-red-500' : 'text-gray-500'}`}>
                        <Icons.heart className={`w-4 h-4 ${isPostLiked ? 'fill-current' : ''}`} />
                        {postLikeCount} 点赞
                      </button>
                      <span>·</span>
                      <span>💬 {post.commentCount || 0} 评论</span>
                      <span>·</span>
                      <span>🔗 {post.shareCount || 0} 分享</span>
                    </div>
                    {/* 文章标题 */}
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">
                      {post.title}
                    </h1>
                    {/* 文章标签 */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-8">
                        {post.tags.map(tag => (
                          <span
                            key={tag.id}
                            className="px-3 py-1 text-sm rounded-full"
                            style={{ 
                              backgroundColor: tag.color + '20', 
                              color: tag.color,
                              border: `1px solid ${tag.color}40`
                            }}
                          >
                            {tag.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* 文章统计信息 */}
                  {(post.readingTime || post.wordCount) && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-8">
                      <div className="flex justify-center gap-6 text-sm text-gray-600">
                        {post.readingTime && (
                          <span>
                            ⏱️ 预计阅读时间：{post.readingTime} 分钟
                          </span>
                        )}
                        {post.wordCount && (
                          <span>
                            📝 字数统计：{post.wordCount} 字
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  {/* Markdown渲染的文章内容 */}
                  <div className="prose prose-lg max-w-none">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeHighlight, rehypeRaw]}
                      components={{
                        // 自定义标题样式
                        h1: ({ children, ...props }) => (
                          <h1 className="text-4xl font-bold text-gray-900 mt-8 mb-6 pb-3 border-b border-gray-200" {...props}>
                            {children}
                          </h1>
                        ),
                        h2: ({ children, ...props }) => (
                          <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-100" {...props}>
                            {children}
                          </h2>
                        ),
                        h3: ({ children, ...props }) => (
                          <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-4" {...props}>
                            {children}
                          </h3>
                        ),
                        h4: ({ children, ...props }) => (
                          <h4 className="text-xl font-bold text-gray-900 mt-6 mb-3" {...props}>
                            {children}
                          </h4>
                        ),
                        h5: ({ children, ...props }) => (
                          <h5 className="text-lg font-bold text-gray-900 mt-4 mb-3" {...props}>
                            {children}
                          </h5>
                        ),
                        h6: ({ children, ...props }) => (
                          <h6 className="text-base font-bold text-gray-900 mt-4 mb-2" {...props}>
                            {children}
                          </h6>
                        ),
                        // 自定义段落样式
                        p: ({ children, ...props }) => (
                          <p className="text-gray-700 leading-relaxed mb-4" {...props}>
                            {children}
                          </p>
                        ),
                        // 自定义代码块样式
                        pre: ({ children, ...props }) => (
                          <pre className="bg-gray-50 rounded-lg p-4 overflow-x-auto border my-4" {...props}>
                            {children}
                          </pre>
                        ),
                        // 自定义代码行内样式
                        code: ({ inline, children, ...props }) => 
                          inline ? (
                            <code className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-sm font-medium" {...props}>
                              {children}
                            </code>
                          ) : (
                            <code className="text-sm" {...props}>{children}</code>
                          ),
                        // 自定义链接样式
                        a: ({ children, href, ...props }) => (
                          <a 
                            href={href} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:text-blue-700 hover:underline font-medium"
                            {...props}
                          >
                            {children}
                          </a>
                        ),
                        // 自定义列表样式
                        ul: ({ children, ...props }) => (
                          <ul className="list-disc pl-6 mb-4 space-y-2" {...props}>
                            {children}
                          </ul>
                        ),
                        ol: ({ children, ...props }) => (
                          <ol className="list-decimal pl-6 mb-4 space-y-2" {...props}>
                            {children}
                          </ol>
                        ),
                        li: ({ children, ...props }) => (
                          <li className="text-gray-700 leading-relaxed" {...props}>
                            {children}
                          </li>
                        ),
                        // 自定义表格样式
                        table: ({ children, ...props }) => (
                          <div className="overflow-x-auto my-6">
                            <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden" {...props}>
                              {children}
                            </table>
                          </div>
                        ),
                        thead: ({ children, ...props }) => (
                          <thead className="bg-gray-50" {...props}>
                            {children}
                          </thead>
                        ),
                        th: ({ children, ...props }) => (
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 border-b border-gray-300" {...props}>
                            {children}
                          </th>
                        ),
                        td: ({ children, ...props }) => (
                          <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-200" {...props}>
                            {children}
                          </td>
                        ),
                        // 自定义引用块样式  
                        blockquote: ({ children, ...props }) => (
                          <blockquote className="border-l-4 border-blue-500 bg-blue-50/50 pl-6 py-4 my-6 italic" {...props}>
                            <div className="text-gray-600">
                              {children}
                            </div>
                          </blockquote>
                        ),
                        // 自定义强调样式
                        strong: ({ children, ...props }) => (
                          <strong className="font-bold text-gray-900" {...props}>
                            {children}
                          </strong>
                        ),
                        em: ({ children, ...props }) => (
                          <em className="italic text-gray-700" {...props}>
                            {children}
                          </em>
                        )
                      }}
                    >
                      {post.content}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
            {/* 右侧悬浮评论区 */}
            <div
              className="hidden lg:block"
              style={{ position: 'fixed', right: 0, top: 'calc(4rem + 0.5rem)', width: '24.5%', height: 'calc(100vh - calc(4rem + 0.5rem))' }}
            >
              <div className="h-full overflow-y-auto overflow-x-hidden overscroll-contain scrollbar-hide" 
                   style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <CommentSection postId={post.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PostDetail;