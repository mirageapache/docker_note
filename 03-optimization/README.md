# 第三階段：優化與最佳實踐

## 🎯 學習目標

- 掌握多階段構建（Multi-stage Builds）
- 優化 Docker 鏡像大小
- 提升構建速度和效率
- 學習安全最佳實踐

## 📚 核心概念

### 1. 多階段構建

多階段構建允許在單個 Dockerfile 中使用多個 FROM 語句，每個階段可以使用不同的基礎鏡像。

**優勢**：
- ✅ 顯著減小最終鏡像大小
- ✅ 將構建依賴和運行依賴分離
- ✅ 提高安全性（生產環境不包含構建工具）
- ✅ 簡化 CI/CD 流程

### 2. 層級緩存優化

Docker 使用層級緩存機制，理解這個機制可以大幅提升構建速度。

**原則**：
- 將不常變動的操作放在前面
- 將經常變動的操作放在後面
- 合理使用 `.dockerignore`

### 3. 鏡像體積優化

**方法**：
- 使用 Alpine 基礎鏡像
- 多階段構建
- 清理臨時文件
- 合併 RUN 指令

## 🚀 實作練習

### 練習 1：基礎多階段構建

📁 [`exercise-01-multistage/`](exercise-01-multistage/)

對比單階段和多階段構建的差異。

### 練習 2：React 應用優化實戰

📁 [`exercise-02-react-optimization/`](exercise-02-react-optimization/)

從 1GB+ 優化到 30MB 以下！

### 練習 3：構建緩存優化

📁 [`exercise-03-cache-optimization/`](exercise-03-cache-optimization/)

學習如何利用 Docker 緩存加速構建。

### 練習 4：安全掃描與最佳實踐

📁 [`exercise-04-security/`](exercise-04-security/)

學習鏡像安全掃描和安全配置。

## 📊 優化效果對比

### 示例：React 應用

| 方式 | 鏡像大小 | 構建時間 | 安全性 |
|------|---------|---------|--------|
| ❌ 未優化 | ~1.2 GB | ~3 分鐘 | ⭐ |
| ⚠️ 使用 Alpine | ~400 MB | ~2 分鐘 | ⭐⭐ |
| ✅ 多階段構建 | ~25 MB | ~2 分鐘 | ⭐⭐⭐⭐ |
| 🌟 完全優化 | ~18 MB | ~1 分鐘 | ⭐⭐⭐⭐⭐ |

## 🔍 Dockerfile 優化對比

### ❌ 未優化版本

```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "start"]
```

**問題**：
- 包含所有開發依賴
- 鏡像體積 > 1 GB
- 包含源代碼和構建工具

### ✅ 優化版本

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

**改進**：
- 多階段構建
- 使用 Alpine 鏡像
- 只包含必要文件
- 鏡像體積 < 30 MB

## 📋 .dockerignore 最佳實踐

```
# 依賴
node_modules
npm-debug.log

# 構建產物
dist
build
*.log

# 開發文件
.git
.gitignore
README.md
.env.local

# IDE
.vscode
.idea
*.swp

# 測試
coverage
.nyc_output
__tests__

# Docker
Dockerfile
docker-compose.yml
.dockerignore
```

## 🎯 優化技巧

### 1. 合併 RUN 指令

```dockerfile
# ❌ 不好：創建多個層級
RUN apt-get update
RUN apt-get install -y package1
RUN apt-get install -y package2
RUN rm -rf /var/lib/apt/lists/*

# ✅ 好：合併為一個層級
RUN apt-get update && \
    apt-get install -y package1 package2 && \
    rm -rf /var/lib/apt/lists/*
```

### 2. 利用構建緩存

```dockerfile
# ✅ 好：先複製 package.json，利用緩存
COPY package*.json ./
RUN npm install
COPY . .

# ❌ 不好：每次代碼變更都重新安裝依賴
COPY . .
RUN npm install
```

### 3. 使用 BuildKit

```powershell
# 啟用 BuildKit（更快的構建）
$env:DOCKER_BUILDKIT=1
docker build -t myapp .

# 或在 docker-compose.yml 中
$env:COMPOSE_DOCKER_CLI_BUILD=1
$env:DOCKER_BUILDKIT=1
docker compose build
```

### 4. 指定明確的版本

```dockerfile
# ❌ 不好：使用 latest
FROM node:latest

# ✅ 好：指定版本
FROM node:18-alpine

# 🌟 更好：指定完整版本
FROM node:18.17.0-alpine3.18
```

## 🔒 安全最佳實踐

### 1. 使用非 root 用戶

```dockerfile
FROM node:18-alpine

# 創建非 root 用戶
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# 設置文件所有者
COPY --chown=nodejs:nodejs . .

# 切換用戶
USER nodejs

CMD ["node", "server.js"]
```

### 2. 掃描漏洞

```powershell
# 使用 Docker Scout 掃描
docker scout cves myapp:latest

# 使用 Trivy 掃描
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy image myapp:latest
```

### 3. 使用 Health Check

```dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1
```

## ✅ 檢查清單

完成這個階段後，你應該能夠：

- [ ] 編寫多階段構建的 Dockerfile
- [ ] 將前端應用鏡像優化到 < 50 MB
- [ ] 理解 Docker 層級緩存機制
- [ ] 使用 `.dockerignore` 排除不必要文件
- [ ] 實施基本的安全措施
- [ ] 使用掃描工具檢查漏洞
- [ ] 理解何時合併 RUN 指令
- [ ] 配置非 root 用戶運行容器

## 📝 學習筆記

請在 [`notes.md`](notes.md) 中記錄你的優化心得。

## 🎓 進階閱讀

- [Dockerfile 最佳實踐](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [多階段構建](https://docs.docker.com/build/building/multi-stage/)
- [BuildKit 文檔](https://docs.docker.com/build/buildkit/)

---

**完成後，繼續前往：** [`04-compose/`](../04-compose/)
