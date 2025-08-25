import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
    // 确保环境变量被正确替换
    rollupOptions: {
      output: {
        // 避免在构建后的代码中暴露环境变量
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
