# 第四階段：Docker Compose 與微服務

## 🎯 學習目標

- 掌握 Docker Compose 的使用
- 理解多容器應用編排
- 學習前後端分離架構的容器化
- 掌握容器間網絡通信
- 管理開發和生產環境配置

## 📚 核心概念

### Docker Compose 是什麼？

Docker Compose 是一個用於定義和運行多容器 Docker 應用的工具。使用 YAML 文件來配置應用的服務，然後通過單個命令創建並啟動所有服務。

### 為什麼需要 Docker Compose？

**沒有 Compose 的情況**：
```bash
# 需要運行多個命令
docker network create my-network
docker run -d --name db --network my-network postgres
docker run -d --name api --network my-network -p 3001:3001 my-api
docker run -d --name frontend --network my-network -p 3000:3000 my-frontend
```

**使用 Compose**：
```bash
# 一個命令搞定
docker compose up
```

## 🏗️ 典型的前端全棧架構

```
┌─────────────────────────────────────────┐
│         Nginx (反向代理)                 │
│         Port: 80/443                     │
└────────────┬────────────────────────────┘
             │
    ┌────────┴─────────┐
    │                  │
┌───▼──────┐    ┌─────▼──────┐
│ Frontend │    │  Backend   │
│ (React)  │    │  (Node.js) │
│ Port:3000│    │  Port:3001 │
└──────────┘    └─────┬──────┘
                      │
                ┌─────▼──────┐
                │  Database  │
                │ (Postgres) │
                │  Port:5432 │
                └────────────┘
```

## 🚀 實作專案

### 專案 1：基礎 Full Stack 應用

📁 [`project-01-basic-fullstack/`](project-01-basic-fullstack/)

**技術棧**：
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Reverse Proxy: Nginx

### 專案 2：進階全棧應用（含認證）

📁 [`project-02-auth-app/`](project-02-auth-app/)

**新增功能**：
- JWT 認證
- Redis 緩存
- 環境變數管理
- 開發/生產環境分離

## 📄 docker-compose.yml 基礎結構

```yaml
version: '3.8'

services:
  # 前端服務
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:3001
    depends_on:
      - backend
    volumes:
      - ./frontend:/app
      - /app/node_modules

  # 後端服務
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/mydb
      - NODE_ENV=development
    depends_on:
      - db
    volumes:
      - ./backend:/app
      - /app/node_modules

  # 資料庫服務
  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🔑 重要概念詳解

### 1. Services（服務）

每個服務是一個容器的配置。

```yaml
services:
  myapp:
    image: nginx:alpine    # 使用現有鏡像
    # 或
    build: ./myapp         # 構建自定義鏡像
```

### 2. Networks（網絡）

容器間通信通過網絡。

```yaml
services:
  frontend:
    networks:
      - app-network
  
  backend:
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

**重要**：同一網絡內的服務可以通過服務名互相訪問！

```javascript
// frontend 可以這樣訪問 backend
fetch('http://backend:3001/api/data')
```

### 3. Volumes（數據卷）

持久化數據和共享文件。

```yaml
services:
  db:
    volumes:
      - db_data:/var/lib/postgresql/data    # 命名卷
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql  # 綁定掛載

volumes:
  db_data:  # 聲明命名卷
```

### 4. Environment Variables（環境變數）

```yaml
services:
  backend:
    environment:
      - NODE_ENV=production
      - API_KEY=secret123
    # 或從文件讀取
    env_file:
      - .env
```

### 5. Depends On（依賴關係）

控制服務啟動順序。

```yaml
services:
  backend:
    depends_on:
      - db
  
  frontend:
    depends_on:
      - backend
```

**注意**：`depends_on` 只確保容器啟動順序，不保證服務就緒。

### 6. Health Checks（健康檢查）

確保服務真正就緒。

```yaml
services:
  db:
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5
  
  backend:
    depends_on:
      db:
        condition: service_healthy
```

## 📋 常用 Docker Compose 命令

```bash
# 啟動所有服務
docker compose up

# 後台運行
docker compose up -d

# 重新構建並啟動
docker compose up --build

# 停止所有服務
docker compose down

# 停止並刪除卷
docker compose down -v

# 查看運行的服務
docker compose ps

# 查看日誌
docker compose logs

# 跟蹤特定服務的日誌
docker compose logs -f frontend

# 進入服務的容器
docker compose exec backend sh

# 運行一次性命令
docker compose run backend npm install

# 重啟服務
docker compose restart backend

# 暫停服務
docker compose pause

# 恢復服務
docker compose unpause
```

## 🎯 實戰場景

### 場景 1：開發環境完整設置

```yaml
# docker-compose.dev.yml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:3001
    ports:
      - "3000:3000"

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.dev
    volumes:
      - ./backend:/app
      - /app/node_modules
    environment:
      - DATABASE_URL=postgresql://dev:dev@db:5432/devdb
    ports:
      - "3001:3001"
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=dev
      - POSTGRES_PASSWORD=dev
      - POSTGRES_DB=devdb
    ports:
      - "5432:5432"
    volumes:
      - dev_db_data:/var/lib/postgresql/data

volumes:
  dev_db_data:
```

使用：
```bash
docker compose -f docker-compose.dev.yml up
```

### 場景 2：Nginx 反向代理

```yaml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - frontend
      - backend

  frontend:
    build: ./frontend
    expose:
      - "3000"

  backend:
    build: ./backend
    expose:
      - "3001"
```

```nginx
# nginx.conf
http {
    upstream frontend {
        server frontend:3000;
    }
    
    upstream backend {
        server backend:3001;
    }
    
    server {
        listen 80;
        
        location / {
            proxy_pass http://frontend;
        }
        
        location /api {
            proxy_pass http://backend;
        }
    }
}
```

## ✅ 檢查清單

完成這個階段後，你應該能夠：

- [ ] 編寫 docker-compose.yml 文件
- [ ] 理解 services、networks、volumes 的配置
- [ ] 使用 Docker Compose 啟動多容器應用
- [ ] 配置容器間的網絡通信
- [ ] 管理環境變數
- [ ] 實現開發和生產環境分離
- [ ] 配置 Nginx 反向代理
- [ ] 使用健康檢查確保服務就緒

## 🐛 常見問題

**Q: 容器無法互相訪問**

A: 確保容器在同一網絡中，使用服務名而不是 localhost

**Q: depends_on 不等待服務就緒**

A: 使用健康檢查 (healthcheck) 配合 `condition: service_healthy`

**Q: 環境變數沒有生效**

A: 檢查 .env 文件位置和 env_file 配置

---

**完成後，繼續前往：** [`05-cicd/`](../05-cicd/)
