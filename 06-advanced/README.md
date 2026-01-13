# 第六階段：進階實戰與最佳實踐

## 🎯 學習目標

- 掌握微前端架構的容器化
- 學習 Monorepo 的 Docker 策略
- 理解性能監控和日誌管理
- 學習 Kubernetes 基礎
- 掌握生產環境最佳實踐

## 📚 進階主題

### 1. 微前端架構

📁 [`micro-frontends/`](micro-frontends/)

**概念**：將大型前端應用拆分為多個小型、獨立部署的應用

**容器化策略**：
- 每個微前端獨立容器
- 使用 Nginx 或專用網關整合
- 獨立構建和部署

### 2. Monorepo 管理

📁 [`monorepo-strategy/`](monorepo-strategy/)

**挑戰**：
- 多個應用共享代碼
- 選擇性構建
- 依賴管理

**解決方案**：
- 使用 Turborepo/Nx
- 多階段構建優化
- 智能緩存策略

### 3. Kubernetes 入門

📁 [`kubernetes-basics/`](kubernetes-basics/)

**核心概念**：
- Pods, Deployments, Services
- 前端應用部署到 K8s
- 滾動更新和回滾

### 4. 監控與日誌

📁 [`monitoring-logging/`](monitoring-logging/)

**技術棧**：
- Prometheus + Grafana (監控)
- ELK Stack (日誌)
- 容器健康檢查

## 🚀 實戰專案

### 專案 1：微前端電商平台

```
┌─────────────────────────────────────┐
│      Nginx Gateway (Port 80)        │
└───────────┬─────────────────────────┘
            │
    ┌───────┴──────────┬──────────┐
    │                  │          │
┌───▼──────┐    ┌─────▼────┐  ┌──▼─────┐
│  Shell   │    │ Products │  │  Cart  │
│ (React)  │    │  (Vue)   │  │(Angular)│
│ Port:3000│    │ Port:3001│  │Port:3002│
└──────────┘    └──────────┘  └────────┘
```

**docker-compose.yml**：
```yaml
version: '3.8'

services:
  gateway:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx-gateway.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - shell
      - products
      - cart

  shell:
    build: ./apps/shell
    expose:
      - "3000"

  products:
    build: ./apps/products
    expose:
      - "3001"

  cart:
    build: ./apps/cart
    expose:
      - "3002"
```

### 專案 2：Monorepo 全棧應用

```
monorepo/
├── apps/
│   ├── web/           # Next.js 應用
│   ├── admin/         # React 管理後台
│   └── api/           # Node.js API
├── packages/
│   ├── ui/            # 共享 UI 組件
│   └── utils/         # 共享工具函數
├── docker-compose.yml
└── Dockerfile.template
```

**優化的 Dockerfile**：
```dockerfile
FROM node:18-alpine AS base
RUN npm install -g turbo
WORKDIR /app

# 複製所有需要的文件
COPY . .

# 只安裝需要的依賴
FROM base AS installer
RUN turbo prune --scope=web --docker

# 構建階段
FROM base AS builder
COPY --from=installer /app/out/json/ .
RUN npm install
COPY --from=installer /app/out/full/ .
RUN turbo run build --filter=web

# 生產階段
FROM nginx:alpine
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html
```

## 📋 生產環境最佳實踐

### 1. 安全加固

```dockerfile
# 使用非 root 用戶
FROM node:18-alpine

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# 設置適當的權限
COPY --chown=nodejs:nodejs . .

USER nodejs

# 只暴露必要的端口
EXPOSE 3000

# 使用健康檢查
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node healthcheck.js || exit 1
```

### 2. 資源限制

```yaml
# docker-compose.yml
services:
  frontend:
    image: myapp:latest
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M
```

### 3. 多階段構建模板

```dockerfile
# ===================================
# Stage 1: Dependencies
# ===================================
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production && \
    npm cache clean --force

# ===================================
# Stage 2: Build
# ===================================
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && \
    npm prune --production

# ===================================
# Stage 3: Production
# ===================================
FROM nginx:alpine AS production

# 安裝 tini（進程管理）
RUN apk add --no-cache tini

# 複製構建產物
COPY --from=builder /app/dist /usr/share/nginx/html

# 複製 Nginx 配置
COPY nginx.conf /etc/nginx/nginx.conf

# 健康檢查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget --quiet --tries=1 --spider http://localhost/health || exit 1

# 使用 tini 作為 init 進程
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["nginx", "-g", "daemon off;"]
```

### 4. 環境變數管理

```javascript
// config.js - 運行時配置
window.APP_CONFIG = {
  API_URL: '${API_URL}',
  ENV: '${ENVIRONMENT}'
};
```

```bash
# entrypoint.sh
#!/bin/sh
set -e

# 替換環境變數
envsubst < /app/config.template.js > /usr/share/nginx/html/config.js

exec "$@"
```

```dockerfile
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
```

## 🔍 性能優化技巧

### 1. 構建優化

```dockerfile
# 使用 .dockerignore 減少 context 大小
# .dockerignore
node_modules
.git
*.md
.env*

# 利用層級緩存
COPY package*.json ./
RUN npm ci
COPY . .  # 這層會在代碼變更時重建
```

### 2. 鏡像優化

```bash
# 分析鏡像層級
docker history myapp:latest

# 使用 dive 分析鏡像
docker run --rm -it \
  -v /var/run/docker.sock:/var/run/docker.sock \
  wagoodman/dive:latest myapp:latest
```

### 3. 網絡優化

```nginx
# nginx.conf
http {
    # 啟用 HTTP/2
    server {
        listen 443 ssl http2;
        
        # Gzip 壓縮
        gzip on;
        gzip_types text/plain text/css application/json application/javascript;
        
        # 瀏覽器緩存
        location ~* \.(js|css|png|jpg|jpeg|gif|ico)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

## 📊 監控設置

### Prometheus + Grafana

```yaml
# docker-compose.monitoring.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    ports:
      - "9090:9090"

  grafana:
    image: grafana/grafana
    ports:
      - "3000:3000"
    volumes:
      - grafana_data:/var/lib/grafana
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin

  node-exporter:
    image: prom/node-exporter
    ports:
      - "9100:9100"

volumes:
  prometheus_data:
  grafana_data:
```

## ✅ 最終檢查清單

完成整個學習路徑後，你應該能夠：

**基礎能力**：
- [ ] 獨立編寫 Dockerfile 和 docker-compose.yml
- [ ] 將任何前端專案容器化
- [ ] 理解鏡像構建和容器運行機制

**進階能力**：
- [ ] 實現多階段構建優化鏡像大小
- [ ] 配置完整的本地開發環境
- [ ] 實現 CI/CD 自動化流程

**實戰能力**：
- [ ] 部署微前端架構
- [ ] 管理 Monorepo 專案的 Docker 配置
- [ ] 設置監控和日誌系統
- [ ] 應用生產環境最佳實踐

**DevOps 能力**：
- [ ] 理解 Kubernetes 基本概念
- [ ] 實現零停機部署
- [ ] 進行性能優化和安全加固

## 🎓 下一步學習方向

### 雲端平台部署
- AWS ECS/EKS
- Google Cloud Run/GKE
- Azure Container Instances

### 容器編排
- Kubernetes 深入學習
- Helm Charts
- Service Mesh (Istio)

### 進階主題
- Serverless Containers
- Edge Computing
- Multi-cloud Strategy

## 🌟 恭喜！

你已經完成了完整的 Docker 學習路徑！現在你具備了：
- ✅ 將前端應用容器化的能力
- ✅ 建立完整開發環境的技能
- ✅ 實施 DevOps 最佳實踐的知識
- ✅ 進入雲原生開發的基礎

繼續實踐，將這些知識應用到真實專案中！🚀
