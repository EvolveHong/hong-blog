# HongBlog 后端项目

基于 Spring Boot 3.x + MyBatis + MySQL 的个人博客后端系统。

## 🚀 技术栈

- **框架**: Spring Boot 3.5.3
- **ORM**: MyBatis 3.0.3
- **数据库**: MySQL 8.0
- **工具**: Lombok
- **构建工具**: Maven
- **JDK版本**: 21

## 📋 项目结构

```
blog-backend/
├── src/main/java/com/hong/blogbackend/
│   ├── BlogBackendApplication.java    # 主启动类
│   ├── common/                        # 公共类
│   │   ├── ApiResponse.java          # 统一响应格式
│   │   └── PageResponse.java         # 分页响应格式
│   ├── config/                       # 配置类
│   │   └── CorsConfig.java           # 跨域配置
│   ├── controller/                   # 控制器层
│   │   └── PostController.java       # 文章控制器
│   ├── dto/                         # 数据传输对象
│   │   ├── PostDetailDTO.java       # 文章详情DTO
│   │   ├── PostListDTO.java         # 文章列表DTO
│   │   └── TagDTO.java              # 标签DTO
│   ├── entity/                      # 实体类
│   │   ├── Category.java            # 分类实体
│   │   ├── Post.java                # 文章实体
│   │   └── Tag.java                 # 标签实体
│   ├── mapper/                      # 数据访问层
│   │   ├── PostMapper.java          # 文章Mapper
│   │   └── TagMapper.java           # 标签Mapper
│   └── service/                     # 业务逻辑层
│       ├── PostService.java         # 文章服务接口
│       └── impl/
│           └── PostServiceImpl.java  # 文章服务实现
├── src/main/resources/
│   ├── mapper/                      # MyBatis映射文件
│   │   └── PostMapper.xml
│   ├── sql/                         # SQL脚本
│   │   ├── init_database.sql        # 数据库初始化
│   │   └── test_data.sql            # 测试数据
│   └── application.properties       # 应用配置
└── pom.xml                         # Maven配置
```

## 🛠️ 环境准备

### 1. 安装必要软件
- JDK 21+
- MySQL 8.0+
- Maven 3.6+
- IDE (推荐 IntelliJ IDEA)

### 2. 数据库准备
```sql
-- 创建数据库
CREATE DATABASE hongblog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 执行初始化脚本
source src/main/resources/sql/init_database.sql;

-- 插入测试数据
source src/main/resources/sql/test_data.sql;
```

### 3. 配置数据库连接
编辑 `src/main/resources/application.properties`：
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hongblog?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai
spring.datasource.username=root
spring.datasource.password=你的数据库密码
```

## 🏃‍♂️ 启动项目

### 1. 命令行启动
```bash
# 进入项目目录
cd blog-backend

# 编译项目
mvn clean compile

# 启动项目
mvn spring-boot:run
```

### 2. IDE启动
- 导入项目到 IDE
- 运行 `BlogBackendApplication.java` 主类

### 3. 验证启动
访问：http://localhost:8080/api/posts

预期返回：
```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "records": [...],
    "total": 3,
    "current": 1,
    "size": 10,
    "pages": 1
  }
}
```

## 📊 API 接口

### 文章相关接口

#### 1. 获取文章列表
```
GET /api/posts?current=1&size=10&sort=top_and_time_desc
```

#### 2. 获取文章详情
```
GET /api/posts/{id}
```

### 响应格式
```json
{
  "code": 200,
  "message": "成功",
  "data": {}
}
```

## 🔧 配置说明

### 关键配置项
- **服务端口**: 8080
- **数据库连接池**: HikariCP
- **日志级别**: DEBUG (Mapper层)
- **跨域支持**: 支持 localhost:5173, localhost:3000
- **时区**: Asia/Shanghai

### 排序支持
- `top_and_time_desc`: 置顶优先 + 时间倒序 (默认)
- `published_time_desc`: 时间倒序
- `published_time_asc`: 时间顺序
- `view_count_desc`: 浏览量倒序
- `like_count_desc`: 点赞数倒序

## 🐛 常见问题

### 1. 数据库连接失败
- 检查MySQL服务是否启动
- 确认数据库名称、用户名、密码正确
- 检查防火墙设置

### 2. 端口占用
```bash
# 查看端口占用
netstat -ano | findstr :8080

# 或修改配置文件中的端口
server.port=8081
```

### 3. 跨域问题
确保前端地址已添加到 `CorsConfig.java` 配置中。

## 📝 开发注意事项

1. **代码规范**: 使用 Lombok 注解减少样板代码
2. **SQL优化**: 合理使用索引，避免N+1查询
3. **异常处理**: 统一异常处理和响应格式
4. **日志记录**: 关键操作添加日志记录
5. **参数校验**: 使用 Jakarta Validation 进行参数校验

## 🔄 版本更新

- v1.0.0: 基础文章查询功能
- 后续规划: 评论系统、点赞功能、缓存优化 