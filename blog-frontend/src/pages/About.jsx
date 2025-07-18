import Navbar from '../components/Navbar';
import { Particles } from '@/components/magicui/particles';

const About = () => {
  const skills = [
    { name: 'Java', level: 95, color: 'bg-red-500' },
    { name: 'Spring Boot', level: 92, color: 'bg-green-500' },
    { name: 'Python', level: 90, color: 'bg-blue-500' },
    { name: 'MySQL', level: 88, color: 'bg-orange-500' },
    { name: 'Redis', level: 85, color: 'bg-red-600' },
    { name: 'Docker', level: 82, color: 'bg-cyan-500' },
    { name: 'AI/深度学习', level: 88, color: 'bg-purple-500' },
    { name: 'Kubernetes', level: 75, color: 'bg-blue-600' },
  ];

  const achievements = [
    {
      title: '示例竞赛奖项一',
      award: '一等奖（示例占位）',
      date: '2024.09',
      icon: '🏆'
    },
    {
      title: '示例竞赛奖项二',
      award: '一等奖（示例占位）',
      date: '2024.10',
      icon: '🥇'
    },
    {
      title: '示例竞赛奖项三',
      award: '二等奖（示例占位）',
      date: '2024.11',
      icon: '🎖️'
    },
    {
      title: '示例编程挑战赛',
      award: '优胜奖（示例占位）',
      date: '2025.01',
      icon: '💻'
    }
  ];

  const projects = [
    {
      title: '示例项目一：AI 应用平台（占位）',
      description: '在此填写你的项目简介，例如技术架构、核心模块与解决的问题。',
      tech: ['Spring Boot', 'Python', 'MySQL', 'Redis', 'Docker'],
      status: '已完成',
      duration: '2024.05 - 2025.02',
      role: '核心开发者',
      github: 'https://github.com/your-username/sample-project-1',
      highlights: [
        '示例亮点 1：在此补充核心技术实现与架构设计',
        '示例亮点 2：在此补充缓存策略或异步任务优化成果',
        '示例亮点 3：在此补充系统并发、稳定性等量化指标'
      ]
    },
    {
      title: '示例项目二：全栈 Web 应用（占位）',
      description: '在此填写你的第二个项目简介，例如基于 Spring Boot 与 React 构建的全栈系统。',
      tech: ['Spring Boot', 'React', 'MySQL', 'Redis'],
      status: '已完成',
      duration: '2024.06 - 2024.10',
      role: '独立全栈开发',
      highlights: [
        '示例亮点 1：合理的数据库索引设计与 SQL 性能优化',
        '示例亮点 2：使用 Redis 缓存热点数据，显著降低接口响应耗时',
        '示例亮点 3：完善的用户鉴权与前后端分离工程实践'
      ]
    }
  ];

  const workExperience = [
    {
      company: '示例科技有限公司 A（占位）',
      position: '后端开发工程师（示例）',
      duration: '2025.07 - 至今',
      location: '城市占位',
      department: '研发中心（占位）',
      description: '在此填写你的工作或实习简介，例如负责的核心系统设计与后端研发内容。',
      responsibilities: [
        '示例职责 1：参与核心业务系统的架构设计与后端接口开发',
        '示例职责 2：优化用户认证与权限体系，提升系统安全性与可扩展性',
        '示例职责 3：完善容器化部署与自动化流水线，提升研发交付效率'
      ],
      techStack: ['Spring Boot', 'MySQL', 'Redis', 'Docker', 'Spring Security', 'JWT'],
      companyIntro: {
        name: '示例产品名称 A（占位）',
        description: '在此填写所参与产品或平台的简介（对外开源时请勿包含公司保密信息）。',
        features: [
          '核心模块 1：分布式服务架构与高可用设计',
          '核心模块 2：统一认证授权与多端接口治理',
          '核心模块 3：高效的数据查询与缓存分层体系'
        ]
      }
    },
    {
      company: '示例科技有限公司 B（占位）',
      position: '全栈开发工程师（示例）',
      duration: '2025.02 - 2025.04',
      location: '城市占位',
      department: '技术部（占位）',
      description: '在此填写你的另一段工作或实习经历简介。',
      responsibilities: [
        '示例职责 1：独立完成前后端功能开发与联调上线',
        '示例职责 2：引入多级缓存与消息队列，优化高并发请求响应速度',
        '示例职责 3：设计检索与存储模块，提升业务数据处理效率'
      ],
      techStack: ['React', 'Spring Boot', 'Redis', 'MySQL', 'Nginx'],
      achievements: [
        '示例成果 1：核心接口响应时间明显下降，系统稳定运行',
        '示例成果 2：业务流程自动化程度显著提升'
      ],
      companyIntro: {
        name: '示例产品名称 B（占位）',
        description: '在此填写对应产品的简要介绍（示例占位）。',
        features: [
          '核心功能 1：前后端分离与响应式界面交互',
          '核心功能 2：异步任务处理与缓存优化方案'
        ]
      }
    }
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative">
        {/* 粒子背景效果 - 与其他页面保持一致 */}
        <Particles
          className="fixed inset-0 pointer-events-none"
          quantity={300}
          ease={80}
          color="#3b82f6"
          refresh
        />
        
        {/* About Section - 占满首屏 */}
        <section className="min-h-screen flex items-center py-16 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                关于我
              </h1>
              <p className="text-lg sm:text-xl text-gray-600">
                passionate about backend development and AI innovation
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="animate-slide-up">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">技术技能</h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-base text-gray-700 font-medium">{skill.name}</span>
                        <span className="text-base text-gray-500 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${skill.color} transition-all duration-1000 ease-out group-hover:scale-x-105`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-slide-up">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">个人简介</h3>
                  <div className="space-y-4 text-base text-gray-600">
                    <p className="flex items-start gap-3">
                      <span className="text-xl">🎓</span>
                      <span>软件工程 / 计算机相关专业背景（个人教育背景占位，可按需修改）</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-xl">💻</span>
                      <span>专注于后端与全栈开发技术栈，熟悉 Java、Spring Boot、React、Python 等技术</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-xl">🤖</span>
                      <span>持续关注 AI 应用与工程化实践，探索效率工具与智能系统构建</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-xl">🏆</span>
                      <span>热爱技术挑战与开源分享（个人荣誉简介占位）</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-xl">🚀</span>
                      <span>掌握分布式架构、Kubernetes容器编排、微服务架构等现代开发技术</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="text-xl">📈</span>
                      <span>注重性能优化，擅长数据库调优、缓存架构设计、系统可用性提升</span>
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">工作/实习经历</h2>
              <p className="text-lg text-gray-600">在技术领域的实践与成长</p>
            </div>

            <div className="space-y-8">
              {workExperience.map((work, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="mb-3 lg:mb-0">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{work.company}</h3>
                      <p className="text-lg text-blue-600 font-semibold mb-2">{work.position}</p>
                      <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
                        <span className="flex items-center gap-2">
                          <span>📅</span>
                          {work.duration}
                        </span>
                        <span className="flex items-center gap-2">
                          <span>📍</span>
                          {work.location}
                        </span>
                        {work.department && (
                          <span className="flex items-center gap-2">
                            <span>🏢</span>
                            {work.department}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-base mb-4 leading-relaxed">{work.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-base font-semibold text-gray-800 mb-2">核心成果/技术亮点：</h4>
                    <ul className="space-y-2">
                      {work.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                          <span className="text-blue-500 text-base mt-0.5">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {work.achievements && (
                    <div className="mb-4">
                      <h4 className="text-base font-semibold text-gray-800 mb-2">业务价值：</h4>
                      <ul className="space-y-1">
                        {work.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                            <span className="text-green-500 text-base">✓</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <h4 className="text-base font-semibold text-gray-800 mb-2">技术栈：</h4>
                    <div className="flex flex-wrap gap-2">
                      {work.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* 公司介绍 */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4">
                    <h4 className="text-base font-semibold text-gray-800 mb-2">
                      {work.companyIntro.name} 简介
                    </h4>
                    <p className="text-gray-700 mb-3 leading-relaxed text-sm">
                      {work.companyIntro.description}
                    </p>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-2 text-sm">核心功能/技术架构：</h5>
                      <ul className="space-y-1">
                        {work.companyIntro.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700 text-xs">
                            <span className="text-blue-500">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">竞赛获奖</h2>
              <p className="text-lg text-gray-600">在各大竞赛中取得的优异成绩</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 text-center"
                >
                  <div className="text-3xl mb-3">{achievement.icon}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2">
                    {achievement.title}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-1 text-sm">{achievement.award}</p>
                  <p className="text-gray-500 text-xs">{achievement.date}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">我的项目</h2>
              <p className="text-lg text-gray-600">一些我正在开发或已完成的核心项目</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <span className={`px-3 py-1 text-sm rounded-full font-medium flex-shrink-0 ml-3 ${
                        project.status === '已完成' 
                          ? 'bg-green-100 text-green-600'
                          : project.status === '开发中'
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
                      <span className="flex items-center gap-2">
                        <span>📅</span>
                        {project.duration}
                      </span>
                      <span className="flex items-center gap-2">
                        <span>👤</span>
                        {project.role}
                      </span>
                    </div>
                    
                    {project.github && (
                      <div className="mb-3">
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline"
                        >
                          🔗 项目地址: {project.github}
                        </a>
                      </div>
                    )}
                    
                    <p className="text-gray-600 text-base mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="text-base font-semibold text-gray-700 mb-2">核心实现/项目亮点：</h4>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-start">
                            <span className="text-blue-500 mr-2 mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;