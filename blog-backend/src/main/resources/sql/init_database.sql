-- =====================================================
-- Hong's Blog Database Schema
-- 博客系统数据库初始化脚本
-- =====================================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS `hongblog` 
DEFAULT CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `hongblog`;

-- =====================================================
-- 1. 前台用户表 (frontend_user)
-- =====================================================
DROP TABLE IF EXISTS `frontend_user`;
CREATE TABLE `frontend_user` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
  `username` VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名(同时作为显示名称)',
  `email` VARCHAR(100) NOT NULL UNIQUE COMMENT '邮箱',
  `password` VARCHAR(255) NOT NULL COMMENT '密码(BCrypt加密)',
  `avatar_url` VARCHAR(255) COMMENT '头像URL',
  `bio` VARCHAR(200) COMMENT '个人简介',
  `website` VARCHAR(100) COMMENT '个人网站',
  `status` TINYINT DEFAULT 1 COMMENT '状态：0-禁用，1-正常',
  `last_login_time` TIMESTAMP NULL COMMENT '最后登录时间',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  
  INDEX `idx_username` (`username`),
  INDEX `idx_email` (`email`),
  INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='前台用户表';

-- =====================================================
-- 2. 管理员表 (admin_user)
-- =====================================================
DROP TABLE IF EXISTS `admin_user`;
CREATE TABLE `admin_user` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '管理员ID',
  `username` VARCHAR(50) NOT NULL UNIQUE COMMENT '管理员用户名',
  `password` VARCHAR(255) NOT NULL COMMENT '密码(BCrypt加密)',
  `email` VARCHAR(100) NOT NULL COMMENT '邮箱',
  `last_login_time` TIMESTAMP NULL COMMENT '最后登录时间',
  `login_ip` VARCHAR(45) COMMENT '最后登录IP',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  
  INDEX `idx_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员表';

-- =====================================================
-- 3. 分类表 (category)
-- =====================================================
DROP TABLE IF EXISTS `category`;
CREATE TABLE `category` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID',
  `name` VARCHAR(50) NOT NULL UNIQUE COMMENT '分类名称',
  `slug` VARCHAR(50) NOT NULL UNIQUE COMMENT '分类别名(URL友好)',
  `description` VARCHAR(200) COMMENT '分类描述',
  `cover_image` VARCHAR(255) COMMENT '分类封面图',
  `sort_order` INT DEFAULT 0 COMMENT '排序权重',
  `post_count` INT DEFAULT 0 COMMENT '文章数量(冗余字段)',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  
  INDEX `idx_slug` (`slug`),
  INDEX `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分类表';

-- =====================================================
-- 4. 标签表 (tag)
-- =====================================================
DROP TABLE IF EXISTS `tag`;
CREATE TABLE `tag` (
  `id` INT PRIMARY KEY AUTO_INCREMENT COMMENT '标签ID',
  `name` VARCHAR(30) NOT NULL UNIQUE COMMENT '标签名称',
  `slug` VARCHAR(50) NOT NULL UNIQUE COMMENT '标签别名(URL友好)',
  `color` VARCHAR(7) DEFAULT '#6366f1' COMMENT '标签颜色(HEX)',
  `description` VARCHAR(100) COMMENT '标签描述',
  `post_count` INT DEFAULT 0 COMMENT '文章数量(冗余字段)',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  
  INDEX `idx_slug` (`slug`),
  INDEX `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='标签表';

-- =====================================================
-- 5. 文章表 (post) - 核心表
-- =====================================================
DROP TABLE IF EXISTS `post`;
CREATE TABLE `post` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '文章ID',
  `title` VARCHAR(200) NOT NULL COMMENT '文章标题',
  `slug` VARCHAR(200) NOT NULL UNIQUE COMMENT '文章别名(URL友好)',
  `summary` TEXT COMMENT '文章摘要(手动编写或自动提取)',
  `content` LONGTEXT NOT NULL COMMENT '文章内容(Markdown格式)',
  `content_html` LONGTEXT COMMENT 'HTML内容(缓存，可选)',
  `cover_image` VARCHAR(255) COMMENT '封面图片URL',
  
  -- 关联字段
  `author_id` INT NOT NULL COMMENT '作者ID(管理员ID)',
  `category_id` INT COMMENT '分类ID',
  
  -- 文章元数据
  `word_count` INT DEFAULT 0 COMMENT '字数统计',
  `reading_time` INT DEFAULT 0 COMMENT '预计阅读时间(分钟)',
  
  -- 状态和统计
  `status` TINYINT DEFAULT 1 COMMENT '状态：0-草稿，1-发布，2-私密，3-删除',
  `is_top` TINYINT DEFAULT 0 COMMENT '是否置顶：0-否，1-是',
  `is_featured` TINYINT DEFAULT 0 COMMENT '是否精选：0-否，1-是',
  `allow_comment` TINYINT DEFAULT 1 COMMENT '是否允许评论：0-否，1-是',
  
  -- 统计字段
  `view_count` INT DEFAULT 0 COMMENT '浏览量',
  `like_count` INT DEFAULT 0 COMMENT '点赞数',
  `comment_count` INT DEFAULT 0 COMMENT '评论数',
  `share_count` INT DEFAULT 0 COMMENT '分享数',
  
  -- 时间字段
  `published_time` TIMESTAMP NULL COMMENT '发布时间',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  
  -- 外键约束
  FOREIGN KEY (`author_id`) REFERENCES `admin_user`(`id`) ON DELETE RESTRICT,
  FOREIGN KEY (`category_id`) REFERENCES `category`(`id`) ON DELETE SET NULL,
  
  -- 索引设计
  INDEX `idx_slug` (`slug`),
  INDEX `idx_author_status` (`author_id`, `status`),
  INDEX `idx_category_status` (`category_id`, `status`),
  INDEX `idx_status_published` (`status`, `published_time`),
  INDEX `idx_status_top_featured` (`status`, `is_top`, `is_featured`),
  INDEX `idx_published_time` (`published_time` DESC),
  INDEX `idx_created_time` (`created_time` DESC),
  INDEX `idx_view_count` (`view_count` DESC),
  INDEX `idx_like_count` (`like_count` DESC),
  FULLTEXT INDEX `idx_fulltext_search` (`title`, `summary`, `content`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='文章表';

-- =====================================================
-- 6. 文章标签关联表 (post_tag)
-- =====================================================
DROP TABLE IF EXISTS `post_tag`;
CREATE TABLE `post_tag` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '关联ID',
  `post_id` BIGINT NOT NULL COMMENT '文章ID',
  `tag_id` INT NOT NULL COMMENT '标签ID',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  
  FOREIGN KEY (`post_id`) REFERENCES `post`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`tag_id`) REFERENCES `tag`(`id`) ON DELETE CASCADE,
  
  UNIQUE KEY `uk_post_tag` (`post_id`, `tag_id`),
  INDEX `idx_post_id` (`post_id`),
  INDEX `idx_tag_id` (`tag_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='文章标签关联表';

-- =====================================================
-- 7. 评论表 (comment)
-- =====================================================
DROP TABLE IF EXISTS `comment`;
CREATE TABLE `comment` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '评论ID',
  `post_id` BIGINT NOT NULL COMMENT '文章ID',
  `parent_id` BIGINT COMMENT '父评论ID(用于回复)',
  `user_id` BIGINT COMMENT '用户ID(注册用户)',
  `author_ip` VARCHAR(45) COMMENT '评论者发布评论时IP',
  `content` TEXT NOT NULL COMMENT '评论内容',
  `status` TINYINT DEFAULT 1 COMMENT '状态：0-待审核，1-已发布，2-已删除',
  `like_count` INT DEFAULT 0 COMMENT '点赞数',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  
  FOREIGN KEY (`post_id`) REFERENCES `post`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`parent_id`) REFERENCES `comment`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `frontend_user`(`id`) ON DELETE SET NULL,
  
  INDEX `idx_post_status` (`post_id`, `status`),
  INDEX `idx_parent_id` (`parent_id`),
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_created_time` (`created_time` DESC),
  INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='评论表';

-- =====================================================
-- 8. 文章浏览记录表 (post_view_log) - 用于统计分析
-- =====================================================
DROP TABLE IF EXISTS `post_view_log`;
CREATE TABLE `post_view_log` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
  `post_id` BIGINT NOT NULL COMMENT '文章ID',
  `user_id` BIGINT COMMENT '用户ID(如果已登录)',
  `visitor_ip` VARCHAR(45) COMMENT '访客IP',
  `user_agent` VARCHAR(500) COMMENT '用户代理',
  `referer` VARCHAR(500) COMMENT '来源页面',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '访问时间',
  
  FOREIGN KEY (`post_id`) REFERENCES `post`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`user_id`) REFERENCES `frontend_user`(`id`) ON DELETE SET NULL,
  
  INDEX `idx_post_id` (`post_id`),
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_created_time` (`created_time`),
  INDEX `idx_post_time` (`post_id`, `created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='文章浏览记录表';

-- =====================================================
-- 9. 用户点赞记录表 (user_like)
-- =====================================================
DROP TABLE IF EXISTS `user_like`;
CREATE TABLE `user_like` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '点赞ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `target_type` TINYINT NOT NULL COMMENT '点赞类型：1-文章，2-评论',
  `target_id` BIGINT NOT NULL COMMENT '目标ID',
  `created_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '点赞时间',
  
  FOREIGN KEY (`user_id`) REFERENCES `frontend_user`(`id`) ON DELETE CASCADE,
  
  UNIQUE KEY `uk_user_target` (`user_id`, `target_type`, `target_id`),
  INDEX `idx_user_id` (`user_id`),
  INDEX `idx_target` (`target_type`, `target_id`),
  INDEX `idx_created_time` (`created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户点赞记录表';

-- =====================================================
-- 初始化数据
-- =====================================================

-- 插入示例管理员账号 (默认测试密码: password，上线前请务必修改)
-- 生成方法: BCrypt.hashpw("your_strong_password", BCrypt.gensalt(10))
INSERT INTO `admin_user` (`username`, `password`, `email`) VALUES 
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@example.com');

-- 插入分类数据
INSERT INTO `category` (`name`, `slug`, `description`, `sort_order`) VALUES
('默认分组', 'default-grouping', '一些无法归类的博客', 1),
('面经', 'interview-experience', '记录我的面试过程', 2),
('计算机基础', 'computer-fundamentals', '分享一些八股重点和难点', 3),
('Java', 'java', 'Java相关知识', 4),
('数据库', 'database', '数据库设计和优化', 5),
('算法题', 'algorithm', '会写一些经典算法题的题解和在刷算法题时遇到的一些难点', 6);

-- 插入标签数据
INSERT INTO `tag` (`name`, `slug`, `color`) VALUES
('Java', 'java', '#6DC33F'),
('Python', 'python', '#6DC33F'),
('Spring Boot', 'spring-boot', '#6DB33F'),
('Redis', 'redis', '#DC382D'),
('MySQL', 'mysql', '#4479A1'),
('深度学习', 'deep-learning', '#FF6F00'),
('RAG', 'rag', '#3F51B5'),
('React', 'react', '#61DAFB'),
('Vue', 'vue', '#61CAFB'),
('Markdown', 'markdown', '#000000');

-- 插入示例文章数据
INSERT INTO `post` (`title`, `slug`, `summary`, `content`, `author_id`, `category_id`, `status`, `view_count`, `like_count`, `reading_time`, `published_time`) VALUES
(
    'Java中为什么拷贝调用的是super.clone()而不是this.clone()',
    'why-does-java-copy-call-super.clone()',
    'super.clone()可以自动识别真正需要clone的那个类，而不是来clone父类的，和之前的super使用父类的方法不太一样。',
    '这个问题是我在学习深拷贝与浅拷贝时思考的。

我们知道`super.clone()`调用的是父类的方法，可是需要拷贝的是调用clone时候的那个对象实例。如果调用的是super的话那么被clone的不就成父类了吗？子类特有的成员怎么办？

要弄清楚这个我们可以通过`getClass()`方法先来看一下调用`super.clone()`的时候到底操作的对象实例是什么。

## 代码示例

```java
// 浅拷贝示例
class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    @Override
    protected Object clone() throws CloneNotSupportedException {
        return super.clone();
    }
}

class Person implements Cloneable {
    int id;

    Person(int id) {
        this.id = id;
    }

    // 浅拷贝
    @Override
    protected Object clone() throws CloneNotSupportedException {
        Object obj = super.clone();
        System.out.println("执行Person的clone时super.clone的类型:" + obj.getClass());
        return obj;
    }
}

class Student extends Person implements Cloneable {
    Address address;

    Student(int id, Address address) {
        super(id);
        this.address = address;
    }

    // 浅拷贝
    @Override
    protected Object clone() throws CloneNotSupportedException {
        Object obj = super.clone();
        System.out.println("执行Student的clone时super.clone的类型:" + obj.getClass());
        return obj;
    }
}

public class Copy {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student s1 = new Student(1, new Address("北京"));
        // 浅拷贝
        Student s2 = (Student) s1.clone();

        System.out.println("浅拷贝后s2的信息：");
        System.out.println("s2.id = " + s2.id); // 输出1
        System.out.println("s2.address = " + s2.address.city); // 输出北京

        System.out.println("把s2的id改为2，city改为上海");
        s2.address.city = "上海";
        s2.id = 2;

        System.out.println("浅拷贝结果：");
        System.out.println("s1.id = " + s1.id); // 输出1
        System.out.println("s2.id = " + s2.id); // 输出2
        System.out.println("s1.address = " + s1.address.city); // 输出上海
    }
}
```

## 运行结果

```
执行Person的clone时super.clone的类型:class Student
执行Student的clone时super.clone的类型:class Student

浅拷贝后s2的信息：
s2.id = 1
s2.address = 北京
把s2的id改为2，city改为上海

浅拷贝结果：
s1.id = 1
s2.id = 2
s1.address = 上海
```

## 分析结论

可以看到实例对象都是Student，说明这个方法是可以自动识别我们需要clone的那个类。

`Object.clone()`的源码为：

```java
@IntrinsicCandidate
protected native Object clone() throws CloneNotSupportedException;
```

可以看到是native方法，用别的语言实现的。鄙人才疏学浅，具体用了什么魔法我就不得而知了。

总之可以知道它可以自动识别真正需要clone的那个类，而不是来clone父类的，和之前的super使用父类的方法不太一样。

> 如果有佬知道到底是怎么实现的可以评论区解答一下。 ',
    1,
    4,
    1,
    0,
    0,
    5,
    NOW()
);

-- 插入文章标签关联
INSERT INTO `post_tag` (`post_id`, `tag_id`) VALUES
-- Spring Boot项目
(1, 1);

-- 更新分类文章数量
UPDATE `category` c SET `post_count` = (
    SELECT COUNT(*) FROM `post` p WHERE p.`category_id` = c.`id` AND p.`status` = 1
);

-- 更新标签文章数量
UPDATE `tag` t SET `post_count` = (
    SELECT COUNT(*) FROM `post_tag` pt 
    JOIN `post` p ON pt.`post_id` = p.`id` 
    WHERE pt.`tag_id` = t.`id` AND p.`status` = 1
);

-- =====================================================
-- 插入示例前台用户数据
-- =====================================================
INSERT INTO `frontend_user` (`username`, `email`, `password`, `avatar_url`, `bio`, `website`) VALUES
('张三', 'zhangsan@example.com', '$2a$10$exampleHash1...', 'https://gravatar.com/avatar/1', '热爱技术的程序员', 'https://zhangsan.dev'),
('李四', 'lisi@example.com', '$2a$10$exampleHash2...', 'https://gravatar.com/avatar/2', 'AI算法研究者', 'https://lisi-ai.com'),
('王五', 'wangwu@example.com', '$2a$10$exampleHash3...', 'https://gravatar.com/avatar/3', '全栈开发工程师', NULL),
('赵六', 'zhaoliu@example.com', '$2a$10$exampleHash4...', NULL, '计算机视觉爱好者', NULL),
('陈七', 'chenqi@example.com', '$2a$10$exampleHash5...', 'https://gravatar.com/avatar/5', '性能优化专家', 'https://chenqi.tech');

-- =====================================================
-- 插入示例评论数据
-- =====================================================
INSERT INTO `comment` (`post_id`, `parent_id`, `user_id`, `author_ip`, `content`, `status`, `like_count`) VALUES
-- Spring Boot文章的评论
(1, NULL, 1, '192.168.1.100', '这篇文章写得太好了！性能优化的思路很清晰，特别是Redis缓存的设计部分，学到了很多。', 1, 15),
(1, NULL, 2, '192.168.1.101', '作者的优化思路很赞，从1.2s优化到0.3s确实很不错。想问一下具体的索引设计能分享一下吗？', 1, 8),
(1, 2, 1, '192.168.1.102', '@李四 索引主要是在商品表上建立了(category_id, status, create_time)的复合索引，还有用户表的一些常用查询字段。', 1, 5),
(1, NULL, 3, '192.168.1.103', 'Redis缓存策略这块确实是重点，我们项目也遇到了类似问题，准备参考这个方案。', 1, 12),
(1, NULL, NULL, '120.79.23.45', '匿名用户路过，感谢分享这么实用的优化经验！', 1, 6),

-- 示例技术文章评论
(2, NULL, 2, '192.168.1.104', '这篇文章对深度学习图像处理的原理解析非常透彻，收获很大！', 1, 20),
(2, NULL, 4, '192.168.1.105', '对计算机视觉的工程化落地很感兴趣，能否分享一下数据集预处理经验？', 1, 14),
(2, 7, 1, '192.168.1.106', '@赵六 数据预处理主要包含尺寸归一化、数据增强和异常样本清洗。', 1, 7),
(2, NULL, 5, '192.168.1.107', '异步任务队列优化这个细节很实用，我们的图像处理项目也可以借鉴。', 1, 9),

-- RAG文章的评论
(3, NULL, 1, '192.168.1.108', 'RAG技术确实是当前AI应用的热点，结合ElasticSearch的方案很有参考价值。', 1, 18),
(3, NULL, 3, '192.168.1.109', '知识问答这个应用场景选择得很好，RAG技术在垂直领域确实有很大优势。', 1, 11),
(3, NULL, 2, '192.168.1.110', '向量检索+关键词检索的多路召回策略很赞，我们也在考虑类似的技术架构。', 1, 13),
(3, 12, 1, '192.168.1.111', '@李四 多路召回确实能提高检索的准确率，建议可以加上重排序模块进一步优化。', 1, 4),
(3, NULL, NULL, '58.243.15.78', '很实用的架构分享，感谢开源！', 1, 8);

-- =====================================================  
-- 插入示例点赞数据
-- =====================================================
INSERT INTO `user_like` (`user_id`, `target_type`, `target_id`) VALUES
-- 文章点赞 (target_type=1)
(1, 1, 1), (1, 1, 2), (1, 1, 3),  -- 张三点赞了3篇文章
(2, 1, 1), (2, 1, 2),             -- 李四点赞了2篇文章  
(3, 1, 1), (3, 1, 3),             -- 王五点赞了2篇文章
(4, 1, 2), (4, 1, 3),             -- 赵六点赞了2篇文章
(5, 1, 1), (5, 1, 2),             -- 陈七点赞了2篇文章

-- 评论点赞 (target_type=2)
(2, 2, 1), (3, 2, 1), (4, 2, 1),  -- 第1条评论的点赞
(1, 2, 2), (3, 2, 2), (5, 2, 2),  -- 第2条评论的点赞
(2, 2, 6), (3, 2, 6), (4, 2, 6),  -- 第6条评论的点赞
(1, 2, 10), (2, 2, 10), (5, 2, 10); -- 第10条评论的点赞

-- =====================================================
-- 插入示例浏览记录数据 
-- =====================================================
INSERT INTO `post_view_log` (`post_id`, `user_id`, `visitor_ip`, `user_agent`, `referer`) VALUES
-- Spring Boot文章浏览记录
(1, 1, '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'https://hongblog.com/'),
(1, 2, '192.168.1.101', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', 'https://google.com/search?q=spring+boot+性能优化'),
(1, 3, '192.168.1.103', 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15', 'https://hongblog.com/blog'),
(1, NULL, '120.79.23.45', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:95.0) Gecko/20100101', 'https://juejin.cn/'),
(1, NULL, '58.243.15.78', 'Mozilla/5.0 (Android 11; Mobile; rv:94.0) Gecko/94.0', 'https://segmentfault.com/'),

-- 深度学习文章浏览记录
(2, 2, '192.168.1.104', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'https://example.com/blog'),
(2, 4, '192.168.1.105', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', 'https://baidu.com/s?wd=深度学习实践'),
(2, 5, '192.168.1.107', 'Mozilla/5.0 (Ubuntu; Linux x86_64; rv:94.0) Gecko/20100101', 'https://example.com/'),

-- RAG文章浏览记录
(3, 1, '192.168.1.108', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'https://hongblog.com/blog'),
(3, 3, '192.168.1.109', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', 'https://bing.com/search?q=RAG架构'),
(3, 2, '192.168.1.110', 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15', 'https://hongblog.com/about');

-- =====================================================
-- 更新统计数据
-- =====================================================

-- 更新文章评论数量
UPDATE `post` p SET `comment_count` = (
    SELECT COUNT(*) FROM `comment` c WHERE c.`post_id` = p.`id` AND c.`status` = 1
);

-- 更新评论点赞数量
UPDATE `comment` c SET `like_count` = (
    SELECT COUNT(*) FROM `user_like` ul WHERE ul.`target_type` = 2 AND ul.`target_id` = c.`id`
);

-- =====================================================
-- 完成初始化
-- =====================================================
SELECT 'Database initialization completed!' as message; 