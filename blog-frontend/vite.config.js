import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import viteCompression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 生成 gzip 与 brotli 压缩文件，部署时可直接回源静态文件
    viteCompression({ algorithm: 'gzip', ext: '.gz', deleteOriginFile: false }),
    viteCompression({ algorithm: 'brotliCompress', ext: '.br', deleteOriginFile: false })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // 环境变量配置
  define: {
    // 确保环境变量在构建时被正确替换
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
  },
  // 构建配置
  build: {
    target: 'es2017',
    cssTarget: 'chrome61',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 600,
    // 确保环境变量被正确替换
    rollupOptions: {
      output: {
        // 避免在构建后的代码中暴露环境变量
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          markdown: ['react-markdown', 'remark-gfm', 'rehype-raw', 'rehype-highlight', 'highlight.js'],
          motion: ['framer-motion']
        },
      },
    },
  },
})
