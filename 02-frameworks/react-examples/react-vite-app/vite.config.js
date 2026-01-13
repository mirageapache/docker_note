import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // 開發服務器配置
  server: {
    // 重要！允許容器外部訪問
    host: '0.0.0.0',
    port: 5173,
    
    // 重要！在 Docker 容器中啟用文件監聽
    watch: {
      usePolling: true,
      interval: 1000
    },
    
    // HMR 配置
    hmr: {
      // 在某些環境可能需要配置
      // clientPort: 5173
    }
  },
  
  // 構建配置
  build: {
    outDir: 'dist',
    sourcemap: false,
    
    // 優化配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
})
