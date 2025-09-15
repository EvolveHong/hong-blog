import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Homepage from './components/Homepage';
const Blog = lazy(() => import('./pages/Blog'));
const PostDetail = lazy(() => import('./pages/PostDetail'));
const About = lazy(() => import('./pages/About'));
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Suspense fallback={null}>
          <Routes>
            {/* 首页路由 */}
            <Route path="/" element={<Homepage />} />
            
            {/* 博客相关路由 */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/post/:id" element={<PostDetail />} />
            
            {/* 关于我页面 */}
            <Route path="/about" element={<About />} />
            
            {/* 404页面 - 可选 */}
            <Route path="*" element={<Homepage />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
