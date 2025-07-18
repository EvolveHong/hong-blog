-- =====================================================
-- 认证系统数据库表
-- =====================================================

-- 1. 前台用户表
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

-- 2. 邮箱验证码存储方案
-- 使用Redis存储验证码，支持TTL自动过期，性能更好
-- Redis Key格式：
--   验证码存储：email_code:register:user@example.com -> "123456" (TTL: 300s)
--   发送限制：resend_limit:register:user@example.com -> timestamp (TTL: 60s)
-- 
-- 优势：
-- 1. 自动过期清理，无需定时任务
-- 2. 内存存储，性能优越
-- 3. 减少数据库负担
-- 4. 支持原子操作

-- 插入测试用户数据（可选）
INSERT INTO `frontend_user` (`username`, `email`, `password`, `avatar_url`, `bio`, `status`) VALUES
('hong', 'hong@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'https://avatars.githubusercontent.com/u/1?v=4', 'HongBlog 创始人', 1),
('testuser', 'test@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', null, '测试用户', 1);

-- 说明：
-- 测试密码都是 "password"，已用BCrypt加密
-- 实际使用时请删除测试数据 