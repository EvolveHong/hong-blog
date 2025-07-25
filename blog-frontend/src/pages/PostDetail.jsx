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

// 评论输入框组件
function CommentInput({ postId, parentId, onSuccess }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
      await blogApi.addComment({ postId, parentId, content });
      setContent('');
      onSuccess && onSuccess();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="mb-6">
      <textarea
        className="w-full border rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
        rows={3}
        placeholder={parentId ? `回复...` : '说点什么吧...'}
        value={content}
        onChange={e => setContent(e.target.value)}
        disabled={loading}
      />
      <div className="flex justify-end mt-2">
        <button
          className="px-5 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-60"
          onClick={handleSubmit}
          disabled={loading || !content.trim()}
        >发表评论</button>
      </div>
    </div>
  );
}

// 子评论平铺列表
function ReplyList({ parentId }) {
  const [replies, setReplies] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const { user } = useAuth();

  const loadReplies = async (cursor) => {
    setLoading(true);
    const res = await blogApi.getReplies({ parentId, cursor, limit: 5 });
    setReplies(prev => [...prev, ...res.data.list]);
    setNextCursor(res.data.next_cursor);
    setLoading(false);
  };
  useEffect(() => { loadReplies(); }, [parentId]);

  return (
    <div className="ml-8 mt-2">
      {replies.map(r => (
        <div key={r.id} className="mb-3 p-3 bg-gray-50 rounded">
          <div className="text-sm text-gray-700 font-medium">
            {r.userInfo?.username || '匿名'} 回复 {r.replyToUsername || ''}：
          </div>
          <div className="text-gray-800 mb-1">{r.content}</div>
          <div className="text-xs text-gray-400 flex items-center gap-2">
            {r.createdTime}
          </div>
        </div>
      ))}
      {nextCursor !== 0 && (
        <button className="text-purple-600 text-sm mt-2" onClick={() => loadReplies(nextCursor)} disabled={loading}>
          {loading ? '加载中...' : '查看更多回复'}
        </button>
      )}
      {user && (
        <button className="text-xs text-purple-500 mt-2" onClick={() => setShowInput(v => !v)}>
          {showInput ? '取消回复' : '我要回复'}
        </button>
      )}
      {showInput && <CommentInput postId={null} parentId={parentId} onSuccess={() => { setReplies([]); loadReplies(); setShowInput(false); }} />}
    </div>
  );
}

// 父评论列表
function ParentCommentList({ postId }) {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshFlag, setRefreshFlag] = useState(0);
  // 新增：记录哪些父评论已展开回复
  const [openReplies, setOpenReplies] = useState({});

  const loadComments = async (cursor) => {
    setLoading(true);
    const res = await blogApi.getParentComments({ postId, cursor, limit: 10 });
    setComments(prev => [...prev, ...res.data.list]);
    setNextCursor(res.data.next_cursor);
    setLoading(false);
  };
  useEffect(() => { setComments([]); setNextCursor(null); loadComments(); }, [postId, refreshFlag]);

  const toggleReplies = (id) => {
    setOpenReplies(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      {comments.length === 0 && !loading && <div className="text-gray-400 text-center my-8">暂无评论，快来抢沙发吧！</div>}
      {comments.map(c => (
        <div key={c.id} className="mb-6 border-b pb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-purple-700">{c.userInfo?.username || '匿名'}</span>
            <span className="text-xs text-gray-400">{c.createdTime}</span>
          </div>
          <div className="text-gray-800 mb-2">{c.content}</div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>👍 {c.likeCount}</span>
            <span>💬 {c.replyCount} 回复</span>
          </div>
          {c.replyCount > 0 && (
            <button
              className="text-purple-600 text-xs mt-2"
              onClick={() => toggleReplies(c.id)}
            >
              {openReplies[c.id] ? '收起回复' : `查看${c.replyCount}条回复`}
            </button>
          )}
          {openReplies[c.id] && <ReplyList parentId={c.id} />}
        </div>
      ))}
      {nextCursor !== 0 && (
        <div className="text-center mt-4">
          <button className="px-4 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200" onClick={() => loadComments(nextCursor)} disabled={loading}>
            {loading ? '加载中...' : '查看更多评论'}
          </button>
        </div>
      )}
    </div>
  );
}

// 评论区主组件
function CommentSection({ postId }) {
  const { isAuthenticated } = useAuth();
  const [refreshFlag, setRefreshFlag] = useState(0);
  if (!isAuthenticated) {
    return <div className="bg-white/80 rounded-lg p-8 mt-10 text-center text-gray-500 shadow">请 <span className="text-purple-600 font-bold cursor-pointer">登录</span> 后查看和发布评论</div>;
  }
  return (
    <div className="bg-white/80 rounded-lg p-8 mt-10 shadow">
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

  // 获取文章详情
  const fetchPost = async (postId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await blogApi.getPostDetail(postId);
      
      if (response.code === 200) {
        setPost(response.data);
        // 更新页面标题
        document.title = `${response.data.title} - 技术博客`;
      } else {
        setError('文章不存在或已删除');
      }
    } catch (error) {
      console.error('获取文章详情失败:', error);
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
      fetchPost(id);
    } else {
      setError('文章ID无效');
      setLoading(false);
    }

    // 清理函数：组件卸载时恢复页面标题
    return () => {
      document.title = '技术博客';
    };
  }, [id]);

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
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-16 relative">
          <Particles
            className="absolute inset-0"
            quantity={300}
            ease={80}
            color="#a855f7"
            refresh
          />
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto mb-4"></div>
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
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-16 relative">
          <Particles
            className="absolute inset-0"
            quantity={300}
            ease={80}
            color="#a855f7"
            refresh
          />
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="text-red-400 text-6xl mb-4">⚠️</div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">加载失败</h3>
              <p className="text-gray-500 mb-4">{error}</p>
              <div className="space-x-4">
                <button 
                  onClick={() => fetchPost(id)}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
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
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 pt-16 relative">
        {/* 粒子背景效果 */}
        <Particles
          className="absolute inset-0"
          quantity={300}
          ease={80}
          color="#a855f7"
          refresh
        />
        {/* 主体三栏flex+sticky悬浮布局 */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-8">
          <div className="w-full flex justify-center gap-6">
            {/* 左侧悬浮栏 3/13 */}
            <div
              className="hidden lg:block flex-shrink-0"
              style={{ width: '22%', minWidth: 200, maxWidth: 320, position: 'sticky', top: 100, height: 'fit-content' }}
            >
              <div className="h-full bg-white/80 rounded-lg shadow p-4 text-center text-gray-400">
                左侧占位内容
              </div>
            </div>
            {/* 中间文章内容栏 7/13 */}
            <div className="flex-shrink-0" style={{ width: '56%', minWidth: 400, maxWidth: 900 }}>
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
                <div className="p-8">
                  {/* 返回按钮 */}
                  <button
                    onClick={handleBackToBlog}
                    className="mb-6 text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200 flex items-center gap-2"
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
                      <span>❤️ {post.likeCount || 0} 点赞</span>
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
                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-8">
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
                            <code className="bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded text-sm font-medium" {...props}>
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
                            className="text-purple-600 hover:text-purple-700 hover:underline font-medium"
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
                          <blockquote className="border-l-4 border-purple-500 bg-purple-50/50 pl-6 py-4 my-6 italic" {...props}>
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
            {/* 右侧悬浮评论区 3/13 */}
            <div
              className="hidden lg:block flex-shrink-0"
              style={{ width: '22%', minWidth: 240, maxWidth: 340, position: 'sticky', top: 100, height: 'fit-content' }}
            >
              <div className="h-full overflow-y-auto">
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