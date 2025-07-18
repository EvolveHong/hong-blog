-- 测试数据脚本
USE `hongblog`;

-- 1. 插入管理员用户
INSERT INTO `admin_user` (`username`, `password`, `email`, `created_time`) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iKXiGiUYDM6d9mg3/oTMOV7XPJ32', 'admin@hongblog.com', NOW());

-- 2. 插入分类数据
INSERT INTO `category` (`name`, `slug`, `description`, `sort_order`, `post_count`, `created_time`, `updated_time`) VALUES
('后端技术', 'backend', 'Java、Spring Boot、微服务等后端技术分享', 1, 0, NOW(), NOW()),
('前端技术', 'frontend', 'React、Vue、JavaScript等前端技术分享', 2, 0, NOW(), NOW()),
('深度学习', 'deep-learning', '机器学习、深度学习算法与应用实践', 3, 0, NOW(), NOW()),
('AI应用', 'ai-applications', '人工智能在各个领域的应用案例', 4, 0, NOW(), NOW());

-- 3. 插入标签数据
INSERT INTO `tag` (`name`, `slug`, `color`, `description`, `post_count`, `created_time`) VALUES
('Spring Boot', 'spring-boot', '#3B82F6', 'Spring Boot框架相关技术', 0, NOW()),
('React', 'react', '#61DAFB', 'React前端框架', 0, NOW()),
('Hooks', 'hooks', '#10B981', 'React Hooks相关', 0, NOW()),
('机器学习', 'machine-learning', '#8B5CF6', '机器学习算法与应用', 0, NOW()),
('性能优化', 'performance', '#EF4444', '应用性能优化技巧', 0, NOW()),
('架构设计', 'architecture', '#F59E0B', '软件架构设计模式', 0, NOW());

-- 4. 插入文章数据
INSERT INTO `post` (
    `title`, `slug`, `summary`, `content`, `cover_image`, `author_id`, `category_id`,
    `word_count`, `reading_time`, `status`, `is_top`, `is_featured`, `allow_comment`,
    `view_count`, `like_count`, `comment_count`, `meta_title`, `meta_description`, `meta_keywords`,
    `published_time`, `created_time`, `updated_time`
) VALUES
(
    'Spring Boot 性能优化实践',
    'spring-boot-optimization',
    '详细介绍Spring Boot应用的性能优化技巧，包括JVM调优、数据库优化、缓存策略等方面的实践经验。',
    '# Spring Boot 性能优化实践\n\n在实际项目开发中，性能优化是一个永恒的话题...\n\n## JVM调优\n\n### 堆内存配置\n```bash\n-Xms2g -Xmx4g -XX:NewRatio=3\n```\n\n### GC调优\n使用G1垃圾收集器可以显著提升应用性能...\n\n## 数据库优化\n\n### 连接池配置\n合理配置数据库连接池参数：\n```yaml\nspring:\n  datasource:\n    hikari:\n      maximum-pool-size: 20\n      minimum-idle: 5\n```\n\n### 索引优化\n确保查询字段都有合适的索引...\n\n## 缓存策略\n\n使用Redis进行数据缓存，减少数据库访问压力...',
    '/images/spring-boot-cover.jpg',
    1, 1, 3500, 8, 1, 1, 0, 1, 256, 23, 8,
    'Spring Boot 性能优化完整指南 - HongBlog',
    '从JVM调优到数据库优化，全面提升Spring Boot应用性能的实践指南',
    'Spring Boot,性能优化,JVM调优,数据库优化',
    '2024-01-15 10:30:00', NOW(), '2024-01-16 14:20:00'
),
(
    'React Hooks 最佳实践',
    'react-hooks-best-practices',
    '深入探讨React Hooks的使用技巧和最佳实践，帮助开发者写出更优雅的React代码。',
    '# React Hooks 最佳实践\n\n## useState的正确使用\n\n```jsx\nconst [count, setCount] = useState(0);\n\n// 正确：使用函数式更新\nsetCount(prev => prev + 1);\n\n// 错误：直接使用state值\nsetCount(count + 1);\n```\n\n## useEffect的依赖管理\n\n避免无限循环，正确管理依赖数组...\n\n## 自定义Hook\n\n将复杂逻辑抽象为自定义Hook，提高代码复用性...',
    '/images/react-hooks-cover.jpg',
    1, 2, 2800, 6, 1, 0, 1, 1, 189, 15, 5,
    'React Hooks 最佳实践指南 - HongBlog',
    '深入探讨React Hooks的使用技巧和最佳实践',
    'React,Hooks,前端开发,最佳实践',
    '2024-01-14 15:20:00', NOW(), NOW()
),
(
    '深度学习模型部署实战',
    'deep-learning-deployment',
    '从模型训练到生产部署，完整介绍深度学习模型的部署流程和注意事项。',
    '# 深度学习模型部署实战\n\n## 模型优化\n\n### 量化压缩\n使用TensorRT或ONNX进行模型优化...\n\n### 模型剪枝\n去除冗余参数，减小模型体积...\n\n## 部署策略\n\n### Docker容器化\n```dockerfile\nFROM python:3.8-slim\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\n```\n\n### Kubernetes编排\n使用K8s进行模型服务的自动扩缩容...',
    '/images/ml-deployment-cover.jpg',
    1, 3, 4200, 10, 1, 0, 0, 1, 142, 18, 3,
    '深度学习模型部署完整指南 - HongBlog',
    '从模型训练到生产部署的完整实战教程',
    '深度学习,模型部署,TensorRT,Docker,Kubernetes',
    '2024-01-12 09:15:00', NOW(), NOW()
);

-- 5. 插入文章标签关联数据
INSERT INTO `post_tag` (`post_id`, `tag_id`, `created_time`) VALUES
(1, 1, NOW()), -- Spring Boot 性能优化实践 -> Spring Boot
(1, 5, NOW()), -- Spring Boot 性能优化实践 -> 性能优化
(1, 6, NOW()), -- Spring Boot 性能优化实践 -> 架构设计
(2, 2, NOW()), -- React Hooks 最佳实践 -> React
(2, 3, NOW()), -- React Hooks 最佳实践 -> Hooks
(3, 4, NOW()); -- 深度学习模型部署实战 -> 机器学习

-- 6. 更新分类的文章数量
UPDATE `category` SET `post_count` = (SELECT COUNT(*) FROM `post` WHERE `category_id` = `category`.`id` AND `status` = 1);

-- 7. 更新标签的文章数量
UPDATE `tag` SET `post_count` = (SELECT COUNT(*) FROM `post_tag` WHERE `tag_id` = `tag`.`id`); 