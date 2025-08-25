import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Particles } from '@/components/magicui/particles';
import Navbar from './Navbar';

const Homepage = () => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const roles = [
    '全栈开发工程师',
    '终身学习者',
    '乐观主义者'
  ];

  useEffect(() => {
    const typeEffect = () => {
      const currentRole = roles[currentIndex];
      let charIndex = 0;
      
      const typing = setInterval(() => {
        if (charIndex < currentRole.length) {
          setTypedText(currentRole.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typing);
          setTimeout(() => {
            const deleting = setInterval(() => {
              if (charIndex > 0) {
                setTypedText(currentRole.slice(0, charIndex - 1));
                charIndex--;
              } else {
                clearInterval(deleting);
                setCurrentIndex((prev) => (prev + 1) % roles.length);
              }
            }, 100);
          }, 2000);
        }
      }, 150);
    };

    typeEffect();
  }, [currentIndex]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative">
      {/* 粒子背景效果 - 使用官方MagicUI组件 */}
      <Particles
        className="fixed inset-0 pointer-events-none"
        quantity={300}
        ease={80}
        color="#3b82f6"
        refresh
      />
      
      {/* Hero Section */}
      <section id="home" className="h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                你好，我是{' '}
                <span className="text-gradient">Hong.</span>
              </h1>
              
              <div className="text-2xl sm:text-3xl lg:text-4xl text-gray-600 mb-8 h-12">
                我是一名{' '}
                <span className="text-blue-600 font-semibold">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>
              
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
                热爱编程与开源，专注于后端开发与前沿技术探索。
                这里记录我的技术心得、项目实践与成长历程。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link
                to="/about"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow"
              >
                了解我的信息
              </Link>
              <Link
                to="/blog"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                查看我的博客
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">联系我</h2>
          <p className="text-xl text-gray-300 mb-8">
            对我的项目感兴趣？让我们开始对话吧！
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:your-email@example.com"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
            >
              <span>📧</span>
              <span>your-email@example.com</span>
            </a>
            
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
            >
              <span>🔗</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default Homepage; 