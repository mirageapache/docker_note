# React + Vite + Docker 實戰

## 📝 專案說明

使用 Vite 構建的 React 應用，展示如何在開發和生產環境中使用 Docker。

## 🚀 快速開始

### 方式 1：使用預構建的專案（推薦初學者）

```powershell
cd react-vite-app

# 開發環境
docker compose up dev

# 訪問 http://localhost:5173

# 生產環境
docker compose up prod

# 訪問 http://localhost:8080
```

### 方式 2：從頭創建專案

```powershell
# 1. 在本地創建 Vite 專案（不在容器內）
npm create vite@latest react-vite-app -- --template react
cd react-vite-app
npm install

# 2. 創建 Dockerfile.dev (開發環境)
# 見下方內容

# 3. 創建 Dockerfile (生產環境)
# 見下方內容

# 4. 創建 docker-compose.yml
# 見下方內容

# 5. 運行
docker compose up dev
```

## 📂 文件結構

```
react-vite-app/
├── Dockerfile              # 生產環境
├── Dockerfile.dev          # 開發環境
├── docker-compose.yml      # 編排文件
├── .dockerignore
├── vite.config.js          # Vite 配置（需要調整）
├── package.json
└── src/
    ├── App.jsx
    ├── main.jsx
    └── ...
```

## 📄 Dockerfile.dev (開發環境)

```dockerfile
FROM node:18-alpine

WORKDIR /app

# 安裝依賴
COPY package*.json ./
RUN npm install

# 複製源代碼
COPY . .

# 暴露 Vite 開發服務器端口
EXPOSE 5173

# 啟動開發服務器
CMD ["npm", "run", "dev"]
```

## 📄 Dockerfile (生產環境 - 多階段構建)

```dockerfile
# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Stage 2: Production
FROM nginx:alpine

# 複製構建產物到 Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# 複製 Nginx 配置（可選）
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

## 📄 docker-compose.yml

```yaml
version: '3.8'

services:
  # 開發環境
  dev:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
    command: npm run dev -- --host

  # 生產環境
  prod:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "8080:80"
    environment:
      - NODE_ENV=production
```

## 📄 vite.config.js 調整

為了讓 HMR 在 Docker 中正常工作：

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',  // 重要！允許外部訪問
    port: 5173,
    watch: {
      usePolling: true  // 重要！在 Docker 中啟用文件監聽
    }
  }
})
```

## 📄 .dockerignore

```
node_modules
dist
.git
.gitignore
README.md
.env.local
.vscode
```

## 📄 nginx.conf (可選)

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 緩存靜態資源
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 🎯 使用場景

### 場景 1：開發環境 Hot Reload

```powershell
# 啟動開發環境
docker compose up dev

# 修改 src/App.jsx
# 瀏覽器自動更新！✨
```

### 場景 2：生產環境測試

```powershell
# 構建並運行生產版本
docker compose up --build prod

# 訪問 http://localhost:8080
# 檢查性能和優化
```

### 場景 3：環境變數管理

```javascript
// src/config.js
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
```

```yaml
# docker-compose.yml
services:
  dev:
    environment:
      - VITE_API_URL=http://localhost:3001
```

## 📊 鏡像大小對比

```powershell
# 查看鏡像大小
docker images | grep react-vite-app

# 預期結果：
# 開發環境：~400-500 MB (包含所有依賴)
# 生產環境：~25-30 MB (Nginx + 靜態文件)
```

## ✅ 檢查清單

- [ ] 理解開發環境和生產環境的 Dockerfile 差異
- [ ] 成功在 Docker 中實現 Hot Module Replacement
- [ ] 理解 Vite 的 `host: '0.0.0.0'` 配置作用
- [ ] 掌握多階段構建減小鏡像體積
- [ ] 學會使用 docker-compose 管理多環境

## 🐛 常見問題

**Q: HMR 不工作，修改代碼不會更新**

A: 檢查：
1. `vite.config.js` 中是否設置了 `host: '0.0.0.0'`
2. `vite.config.js` 中是否設置了 `usePolling: true`
3. `docker-compose.yml` 中是否使用 `--host` 參數

**Q: 無法訪問開發服務器**

A: 確保：
1. 端口映射正確 `-p 5173:5173`
2. Vite 配置中 `host: '0.0.0.0'`
3. 防火牆沒有阻擋

**Q: node_modules 每次都重新安裝**

A: 在 `docker-compose.yml` 中使用匿名卷：
```yaml
volumes:
  - .:/app
  - /app/node_modules  # 這會防止覆蓋
```

---

**下一步：** [Vue + Vite 範例](../vue-vite-app/)
