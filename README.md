# HongBlog

一个前后端分离的现代化个人博客与个人主页系统，后端基于 **Spring Boot 3 + MyBatis-Plus + MySQL + Redis + Spring Security (JWT)**，前端基于 **React 19 + Vite 7 + Tailwind CSS + Framer Motion** 构建。

![Java](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.4-brightgreen?logo=springboot)
![React](https://img.shields.io/badge/React-19.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?logo=tailwindcss)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql)
![Redis](https://img.shields.io/badge/Redis-Cache-DC382D?logo=redis)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

---

## ✨ 功能特性

### 内容与阅读
- **个人主页与关于页**：动态粒子背景、打字机效果简介、技能树、个人经历、竞赛荣誉与项目展示。
- **文章系统**：支持 Markdown 渲染（GFM 表格/任务列表、代码语法高亮）、分页浏览、关键词检索、置顶优先及多维度排序（时间 / 浏览量 / 点赞数）。
- **分类筛选与标签**：左侧动态分类栏（仅展示包含文章的分类并支持排序），支持按分类筛选文章与标签展示。
- **阅读统计**：自动记录文章浏览量及访客日志（支持 Nginx 反代透传真实客户端 IP）。

### 用户与互动
- **认证与鉴权**：基于 Spring Security + JWT 无状态认证，密码采用 BCrypt 加密存储。
- **邮箱验证码注册**：集成 SMTP HTML 邮件发送，验证码存入 Redis 并内置 5 分钟过期、60 秒重发冷却与每小时频控限制。
- **二级评论系统**：支持父评论与子回复、基于 **Cursor（游标）** 的倒序分页加载，支持用户删除自己发布的评论。
- **点赞系统**：支持对文章/评论进行点赞与取消点赞切换，实时返回点赞总数与用户点赞状态。

### 性能与工程化
- **前端构建优化**：路由级 `React.lazy` 懒加载、Vite 手动分包（`vendor` / `markdown` / `motion`），以及构建期自动生成 `.gz`（Gzip）与 `.br`（Brotli）静态压缩资源。

---

## 🛠️ 技术栈

| 模块 | 技术选型 |
| :--- | :--- |
| **后端核心** | Java 21、Spring Boot 3.5.4、Spring Web、Spring Validation、Actuator |
| **数据与缓存** | MySQL 8.0、MyBatis-Plus 3.5.7、HikariCP、Redis (Lettuce) |
| **安全与邮件** | Spring Security、JJWT 0.11.5、Spring Boot Mail (SMTP) |
| **前端核心** | React 19、React Router 7、Vite 7、Axios |
| **样式与动效** | Tailwind CSS 3.4、Framer Motion、Lucide Icons、Magic UI |
| **Markdown** | react-markdown、remark-gfm、rehype-highlight、highlight.js |

---

## 📁 项目结构

```text
hong-blog/
├── blog-backend/                          # Spring Boot 后端服务
│   ├── src/main/java/com/hong/blogbackend/
│   │   ├── common/                        # 统一响应体与分页包装 (ApiResponse / PageResponse)
│   │   ├── config/                        # Spring Security、CORS、JWT 过滤器配置
│   │   ├── controller/                    # REST API 控制器 (Auth / Post / Category / Comment / Like)
│   │   ├── dto/                           # 请求与响应 DTO
│   │   ├── entity/                        # 数据库实体类
│   │   ├── mapper/                        # MyBatis Mapper 接口
│   │   ├── service/                       # 业务逻辑层及实现
│   │   └── util/                          # JWT、密码加密、验证码、真实 IP 工具类
│   ├── src/main/resources/
│   │   ├── mapper/                        # MyBatis XML 映射文件
│   │   ├── sql/                           # 数据库建表与示例数据脚本
│   │   └── application.properties         # 应用配置文件
│   └── pom.xml
│
└── blog-frontend/                         # React + Vite 前端应用
    ├── public/                            # 静态资源
    ├── src/
    │   ├── components/                    # 公共组件（导航栏、分页、登录/注册弹窗、动效组件）
    │   ├── config/                        # 环境变量与站点配置
    │   ├── contexts/                      # 全局认证上下文 (AuthContext)
    │   ├── pages/                         # 页面组件（Blog / PostDetail / About）
    │   └── services/                      # Axios 封装与各模块 API
    ├── package.json
    └── vite.config.js
```

---

## 🚀 快速开始

### 1. 环境要求

- **JDK**: 21+
- **Maven**: 3.6+
- **Node.js**: 18+（建议 20 LTS）
- **MySQL**: 8.0+
- **Redis**: 6.0+

### 2. 初始化数据库

创建数据库并依次执行 SQL 脚本：

```sql
CREATE DATABASE hongblog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hongblog;
```

按需导入 `blog-backend/src/main/resources/sql/` 下的脚本：
- `init_database.sql`：核心表结构与基础初始化数据
- `auth_tables.sql`：前端用户认证相关表结构与测试账号
- `test_data.sql`（可选）：示例文章、分类与标签测试数据

### 3. 配置并启动后端

修改 `blog-backend/src/main/resources/application.properties`（建议使用环境变量或本地 `application-local.properties` 覆盖敏感项，切勿将真实密钥提交到仓库）：

```properties
# 数据库配置
spring.datasource.url=jdbc:mysql://localhost:3306/hongblog?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=your_db_username
spring.datasource.password=your_db_password

# JWT 密钥（生产环境请使用至少 32 位高强度随机字符串）
app.jwt.secret=your_strong_jwt_secret_key_at_least_32_chars

# 邮箱 SMTP 配置（用于注册/重置密码验证码）
spring.mail.host=smtp.qq.com
spring.mail.port=587
spring.mail.username=your_email@example.com
spring.mail.password=your_smtp_auth_code

# Redis 配置
spring.data.redis.host=localhost
spring.data.redis.port=6379
```

启动后端服务（默认监听 `8080` 端口）：

```bash
cd blog-backend
mvn spring-boot:run
```

### 4. 配置并启动前端

在 `blog-frontend/` 目录下确认环境变量文件 `.env.development`：

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_SITE_URL=http://localhost:5173
VITE_APP_TITLE=HongBlog
```

安装依赖并启动开发服务器（默认访问 `http://localhost:5173`）：

```bash
cd blog-frontend
npm install
npm run dev
```

---

## 📡 核心 API 概览

| 模块 | 方法 | 路径 | 说明 |
| :--- | :--- | :--- | :--- |
| **文章** | `GET` | `/api/posts` | 分页获取文章列表（支持分类、关键词、排序） |
| **文章** | `GET` | `/api/posts/{id}` | 获取文章详情并记录浏览日志 |
| **分类** | `GET` | `/api/categories/list` | 获取非空分类列表（按排序值返回） |
| **认证** | `POST` | `/api/auth/send-code` | 发送邮箱验证码 |
| **认证** | `POST` | `/api/auth/register` | 用户注册并返回 JWT |
| **认证** | `POST` | `/api/auth/login` | 用户登录并返回 JWT |
| **认证** | `GET / PUT` | `/api/auth/profile` | 获取 / 更新当前登录用户信息 |
| **评论** | `GET` | `/api/comments/parents` | 游标分页获取文章父评论 |
| **评论** | `GET` | `/api/comments/replies` | 游标分页获取子评论回复 |
| **评论** | `POST` | `/api/comments` | 发表评论 / 回复 |
| **评论** | `POST` | `/api/comments/delete` | 删除自己发布的评论 |
| **点赞** | `POST` | `/api/likes/toggle` | 点赞 / 取消点赞切换 |
| **点赞** | `GET` | `/api/likes/count` | 查询点赞数 |
| **点赞** | `GET` | `/api/likes/status` | 查询当前用户点赞状态 |

---

## 🌐 生产部署参考

### 1. 打包前后端

```bash
# 构建前端静态资源（输出至 blog-frontend/dist）
cd blog-frontend
npm run build

# 打包后端 JAR（输出至 blog-backend/target/）
cd ../blog-backend
mvn clean package -DskipTests
```

### 2. Nginx 反向代理示例

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 开启预压缩静态资源支持（配合 Vite gzip 插件）
    gzip_static on;

    # 前端静态文件
    location / {
        root /var/www/hong-blog/frontend;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # 后端 API 反向代理（透传真实 IP 用于浏览日志统计）
    location /api/ {
        proxy_pass http://127.0.0.1:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 📄 License

本项目基于 [MIT License](./LICENSE) 开源，详见 LICENSE 文件。
