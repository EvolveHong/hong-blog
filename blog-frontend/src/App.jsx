import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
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
      </div>
    </Router>
  );
}

export default App;
