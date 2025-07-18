# 环境配置说明

## 🔧 本地开发环境

创建 `.env.development` 文件：

```bash
# 开发环境配置
VITE_API_BASE_URL=http://localhost:8080/api
VITE_SITE_URL=http://localhost:3000
```

## 🚀 生产环境配置

### 方式一：环境变量文件

创建 `.env.production` 文件：

```bash
# 生产环境配置
VITE_API_BASE_URL=https://api.hongblog.com
VITE_SITE_URL=https://hongblog.com
```

### 方式二：构建时指定

```bash
# 构建时指定环境变量
VITE_SITE_URL=https://hongblog.com \
VITE_API_BASE_URL=https://api.hongblog.com \
npm run build
```

### 方式三：修改代码配置

在 `src/config/env.js` 中直接修改生产环境配置：

```javascript
// 生产环境默认配置
if (import.meta.env.PROD) {
  // 替换为你的实际域名
  return 'https://your-domain.com';
}
```

## 🌍 部署到Ubuntu服务器

### 1. 使用域名（推荐）

```bash
# 购买域名并配置DNS解析
# 例如：hongblog.com -> 你的服务器IP

# 配置Nginx反向代理
server {
    listen 80;
    server_name hongblog.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name hongblog.com;
    
    # SSL证书配置
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # 前端静态文件
    location / {
        root /path/to/blog-frontend/dist;
        try_files $uri $uri/ /index.html;
    }
    
    # 后端API代理
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 2. 使用IP地址（临时方案）

```bash
# 如果暂时没有域名，可以使用IP
VITE_SITE_URL=http://your-server-ip
VITE_API_BASE_URL=http://your-server-ip:8080/api
npm run build
```

## 📋 配置检查清单

### 开发环境 ✅
- [ ] `window.location.origin` = `http://localhost:3000`
- [ ] API调用正常
- [ ] SEO标签包含localhost（开发阶段可忽略）

### 生产环境 ✅
- [ ] 域名解析正确
- [ ] HTTPS证书配置
- [ ] 环境变量设置正确
- [ ] SEO标签包含正确的生产域名
- [ ] 社交媒体分享预览正常

## 🔍 常见问题

### Q1: SEO URL显示IP地址而不是域名？
**解决**：设置 `VITE_SITE_URL` 环境变量为你的域名

### Q2: 生产环境API调用失败？
**解决**：检查 `VITE_API_BASE_URL` 是否正确配置

### Q3: 社交媒体分享显示异常？
**解决**：确保 `VITE_SITE_URL` 使用HTTPS协议

### Q4: 开发环境正常，生产环境SEO异常？
**解决**：检查构建时是否使用了正确的环境变量

## 🎯 最佳实践

1. **开发环境**：使用自动检测 (`window.location.origin`)
2. **生产环境**：明确配置域名
3. **SEO优化**：始终使用HTTPS
4. **域名统一**：API和前端使用同一域名的不同子域

## 示例配置

```javascript
// 开发环境自动检测
// window.location.origin = "http://localhost:3000"

// 生产环境明确配置
// config.baseUrl = "https://hongblog.com"

// 生成的SEO URL
// 开发：http://localhost:3000/posts/article-slug
// 生产：https://hongblog.com/posts/article-slug
``` 