# 第五階段：CI/CD 與自動化部署

## 🎯 學習目標

- 掌握 CI/CD 基本概念
- 使用 GitHub Actions 自動構建 Docker 鏡像
- 實現自動化測試和部署
- 學習鏡像倉庫管理
- 理解容器化應用的發布流程

## 📚 核心概念

### 什麼是 CI/CD？

**CI (Continuous Integration) 持續集成**：
- 自動運行測試
- 自動構建應用
- 及早發現問題

**CD (Continuous Deployment) 持續部署**：
- 自動部署到測試/生產環境
- 快速交付功能
- 減少人為錯誤

### Docker 在 CI/CD 中的角色

```
代碼提交 → 自動測試 → 構建鏡像 → 推送到倉庫 → 部署到服務器
   ↓          ↓          ↓           ↓            ↓
 GitHub    GitHub     Docker      Docker Hub    Production
          Actions     Build       Registry       Server
```

## 🚀 實作專案

### 專案 1：GitHub Actions 基礎

📁 [`project-01-github-actions-basic/`](project-01-github-actions-basic/)

**內容**：
- 自動測試
- 構建 Docker 鏡像
- 推送到 Docker Hub

### 專案 2：完整 CI/CD 管道

📁 [`project-02-full-cicd/`](project-02-full-cicd/)

**內容**：
- 多環境部署（開發、測試、生產）
- 自動化測試
- 鏡像標籤管理
- 部署到雲端平台

## 📄 GitHub Actions 工作流程示例

### 基礎工作流程

```yaml
# .github/workflows/docker-build.yml
name: Docker Build and Push

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: |
            ${{ secrets.DOCKER_USERNAME }}/myapp:latest
            ${{ secrets.DOCKER_USERNAME }}/myapp:${{ github.sha }}
```

### 包含測試的工作流程

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run tests
        run: |
          docker compose -f docker-compose.test.yml up --abort-on-container-exit
          docker compose -f docker-compose.test.yml down

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build and push Docker image
        # ... (同上)

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to production
        # 部署步驟
```

## 🔑 重要概念

### 1. 鏡像標籤策略

```yaml
# 多種標籤策略
tags: |
  myapp:latest                    # 最新版本
  myapp:${{ github.sha }}         # Git commit SHA
  myapp:${{ github.ref_name }}    # 分支名稱
  myapp:v1.2.3                    # 語義化版本
```

### 2. 多階段構建與 CI/CD

```dockerfile
# Dockerfile 優化用於 CI/CD
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
```

### 3. 環境變數與密鑰管理

在 GitHub 設置密鑰：
```
Settings → Secrets and variables → Actions → New repository secret
```

常用密鑰：
- `DOCKER_USERNAME`
- `DOCKER_PASSWORD`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

使用：
```yaml
env:
  API_KEY: ${{ secrets.API_KEY }}
```

### 4. 緩存優化構建速度

```yaml
- name: Build with cache
  uses: docker/build-push-action@v4
  with:
    context: .
    cache-from: type=gha
    cache-to: type=gha,mode=max
    push: true
    tags: myapp:latest
```

## 📋 完整 CI/CD 範例

### Frontend (React) CI/CD

```yaml
# .github/workflows/frontend-cicd.yml
name: Frontend CI/CD

on:
  push:
    branches: [ main ]
    paths:
      - 'frontend/**'

jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: frontend
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build

  build-and-push:
    needs: test
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}
      
      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v4
        with:
          images: ${{ secrets.DOCKER_USERNAME }}/frontend
          tags: |
            type=sha
            type=raw,value=latest
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: ./frontend
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    
    steps:
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /app
            docker compose pull frontend
            docker compose up -d frontend
```

## 🎯 實戰場景

### 場景 1：自動測試並構建

```yaml
name: Test and Build

on: [push, pull_request]

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run tests in Docker
        run: |
          docker compose -f docker-compose.test.yml run --rm test
      
      - name: Build production image
        if: github.ref == 'refs/heads/main'
        run: |
          docker build -t myapp:${{ github.sha }} .
```

### 場景 2：多環境部署

```yaml
name: Multi-Environment Deploy

on:
  push:
    branches:
      - develop    # 部署到開發環境
      - staging    # 部署到測試環境
      - main       # 部署到生產環境

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set environment
        run: |
          if [[ ${{ github.ref }} == 'refs/heads/main' ]]; then
            echo "ENVIRONMENT=production" >> $GITHUB_ENV
          elif [[ ${{ github.ref }} == 'refs/heads/staging' ]]; then
            echo "ENVIRONMENT=staging" >> $GITHUB_ENV
          else
            echo "ENVIRONMENT=development" >> $GITHUB_ENV
          fi
      
      - name: Deploy to ${{ env.ENVIRONMENT }}
        run: |
          echo "Deploying to ${{ env.ENVIRONMENT }}"
          # 部署邏輯
```

### 場景 3：零停機部署

```bash
# 在服務器上使用 docker compose 實現零停機
#!/bin/bash

# 拉取最新鏡像
docker compose pull

# 使用滾動更新
docker compose up -d --no-deps --build --scale frontend=2 frontend

# 等待新容器就緒
sleep 10

# 移除舊容器
docker compose up -d --no-deps --scale frontend=1 frontend
```

## 🔧 常用工具

### 1. Docker Hub 自動構建

在 Docker Hub 設置自動構建：
1. 連接 GitHub 倉庫
2. 配置構建規則
3. 自動構建和推送

### 2. GitLab CI/CD

```yaml
# .gitlab-ci.yml
stages:
  - test
  - build
  - deploy

test:
  stage: test
  script:
    - npm test

build:
  stage: build
  script:
    - docker build -t myapp .
  only:
    - main

deploy:
  stage: deploy
  script:
    - docker push myapp:latest
  only:
    - main
```

## ✅ 檢查清單

完成這個階段後，你應該能夠：

- [ ] 理解 CI/CD 基本概念和流程
- [ ] 編寫 GitHub Actions 工作流程
- [ ] 自動運行測試並構建 Docker 鏡像
- [ ] 推送鏡像到 Docker Hub 或其他倉庫
- [ ] 管理鏡像標籤和版本
- [ ] 實現多環境部署策略
- [ ] 使用 GitHub Secrets 管理敏感信息
- [ ] 優化 CI/CD 構建速度

## 🐛 常見問題

**Q: GitHub Actions 構建很慢**

A: 使用緩存：
```yaml
cache-from: type=gha
cache-to: type=gha,mode=max
```

**Q: 如何安全存儲密碼？**

A: 使用 GitHub Secrets，永遠不要在代碼中硬編碼

**Q: 如何實現零停機部署？**

A: 使用滾動更新或藍綠部署策略

---

**完成後，繼續前往：** [`06-advanced/`](../06-advanced/)
