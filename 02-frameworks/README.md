# 第二階段：現代前端框架容器化

## 🎯 學習目標

- 掌握 React、Vue 等主流框架的容器化
- 理解開發環境與生產環境的差異
- 在 Docker 中實現 Hot Module Replacement (HMR)
- 學習環境變數管理

## 📚 本階段內容

### React 生態系

- [ ] Create React App 容器化
- [ ] Vite + React 容器化
- [ ] Next.js 應用容器化
- [ ] 開發環境 Hot Reload 配置

📁 [`react-examples/`](react-examples/)

---

### Vue 生態系

- [ ] Vue CLI 應用容器化
- [ ] Vite + Vue 容器化
- [ ] Nuxt.js 應用容器化

📁 [`vue-examples/`](vue-examples/)

---

### 通用概念

- [ ] 開發環境 vs 生產環境
- [ ] 環境變數管理
- [ ] Node 版本管理
- [ ] 依賴緩存優化

📁 [`concepts/`](concepts/)

---

## 🔑 核心概念

### 開發環境 Dockerfile

開發環境需要：
- Hot Module Replacement (HMR)
- Source maps
- 開發伺服器
- Volume 掛載源代碼

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

### 生產環境 Dockerfile

生產環境需要：
- 優化的構建產物
- 小體積鏡像
- 靜態文件服務器（如 Nginx）
- 安全性

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 📋 常見問題與解決方案

### 問題 1：HMR 在 Docker 中不工作

**原因**：文件系統監聽在某些環境下可能失效

**解決方案**：
```javascript
// vite.config.js / vue.config.js
export default {
  server: {
    watch: {
      usePolling: true
    }
  }
}
```

### 問題 2：Node modules 構建緩慢

**解決方案**：利用 Docker 層級緩存

```dockerfile
# ✅ 好的做法：先複製 package.json，利用緩存
COPY package*.json ./
RUN npm install
COPY . .

# ❌ 不好的做法：複製所有文件後安裝
COPY . .
RUN npm install
```

### 問題 3：鏡像體積過大

**解決方案**：
- 使用 alpine 基礎鏡像
- 多階段構建
- 使用 `.dockerignore`
- 清理不必要的依賴

## ✅ 檢查清單

完成這個階段後，你應該能夠：

- [ ] 容器化 React 應用（開發和生產環境）
- [ ] 容器化 Vue 應用（開發和生產環境）
- [ ] 在 Docker 中實現 Hot Reload
- [ ] 理解並實現多階段構建
- [ ] 管理不同環境的環境變數
- [ ] 優化 Node.js 應用的 Docker 構建

## 📝 學習筆記

請在 [`notes.md`](notes.md) 中記錄你的學習心得。

---

**完成後，繼續前往：** [`03-optimization/`](../03-optimization/)
