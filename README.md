# Docker 前端學習路徑 🐳

這是一個專為前端工程師設計的 Docker 學習專案，從基礎到進階，透過實際操作來掌握 Docker 技術。

## 📚 學習路徑

### 第一階段：基礎概念與操作 (1-2週)
**目標：理解 Docker 核心概念，能夠運行和管理簡單容器**

- [ ] Docker 基本概念（Image、Container、Dockerfile）
- [ ] 常用 Docker 指令
- [ ] 將靜態網站容器化
- [ ] 理解端口映射和數據卷
- [ ] Docker Hub 的使用

**實作專案：**
- 簡單的 HTML/CSS/JS 靜態網站
- 使用 Nginx 提供服務

📁 [`01-basics/`](01-basics/)

---

### 第二階段：現代前端框架容器化 (2-3週)
**目標：掌握主流前端框架的 Docker 配置**

- [ ] React 應用容器化
- [ ] Vue 應用容器化
- [ ] 開發環境 vs 生產環境配置
- [ ] Hot Reload 在 Docker 中的實現
- [ ] 環境變數管理

**實作專案：**
- React + Vite 開發環境
- Vue CLI 應用部署
- Next.js SSR 應用

📁 [`02-frameworks/`](02-frameworks/)

---

### 第三階段：多階段構建與優化 (1-2週)
**目標：優化 Docker 鏡像大小和構建效率**

- [ ] Multi-stage Builds 多階段構建
- [ ] 鏡像層級優化
- [ ] .dockerignore 的使用
- [ ] 緩存策略
- [ ] 鏡像安全掃描

**實作專案：**
- 優化後的生產級 React 應用
- 鏡像大小對比實驗

📁 [`03-optimization/`](03-optimization/)

---

### 第四階段：Docker Compose 與微服務 (2-3週)
**目標：管理多容器應用，理解前後端分離架構**

- [ ] Docker Compose 基礎
- [ ] 前端 + API + 資料庫的組合
- [ ] 服務間網絡通信
- [ ] 容器編排
- [ ] 本地開發環境完整搭建

**實作專案：**
- 前端 (React) + 後端 (Node.js) + 資料庫 (PostgreSQL)
- Nginx 反向代理配置
- 開發與生產環境分離

📁 [`04-compose/`](04-compose/)

---

### 第五階段：CI/CD 與部署 (2-3週)
**目標：自動化構建和部署流程**

- [ ] GitHub Actions 整合
- [ ] GitLab CI 配置
- [ ] 自動化測試在容器中運行
- [ ] Docker Registry 使用
- [ ] 部署到雲端平台（AWS、Azure、GCP）
- [ ] Kubernetes 基礎概念

**實作專案：**
- GitHub Actions 自動構建和推送鏡像
- 自動化部署管道
- 零停機時間部署

📁 [`05-cicd/`](05-cicd/)

---

### 第六階段：進階實戰 (持續學習)
**目標：解決實際問題，掌握最佳實踐**

- [ ] 微前端架構的容器化
- [ ] Monorepo 的 Docker 策略
- [ ] 性能監控和日誌收集
- [ ] 安全最佳實踐
- [ ] Kubernetes 部署前端應用
- [ ] Service Mesh 概念

**實作專案：**
- 完整的企業級前端應用部署
- 多環境配置管理
- 監控和告警系統

📁 [`06-advanced/`](06-advanced/)

---

## 🛠️ 前置需求

- 已安裝 Docker Desktop (Windows/Mac) 或 Docker Engine (Linux)
- 基本的終端機/命令列操作知識
- 熟悉至少一種前端框架（React、Vue 或 Angular）
- 基本的 Git 版本控制知識

## 📖 推薦學習順序

1. **按照階段順序學習**：從 01-basics 開始，逐步進階
2. **動手實作**：每個階段都有對應的實作專案，務必親手操作
3. **記錄筆記**：在每個專案的 `notes.md` 中記錄學習心得
4. **實驗與除錯**：遇到問題時，嘗試自己解決，這是最好的學習方式

## 🎯 學習目標

完成這個學習路徑後，你將能夠：

- ✅ 獨立將前端專案容器化
- ✅ 撰寫高效的 Dockerfile 和 docker-compose.yml
- ✅ 優化 Docker 鏡像大小和構建時間
- ✅ 建立完整的本地開發環境
- ✅ 設置 CI/CD 自動化部署管道
- ✅ 理解容器化在前端開發中的最佳實踐
- ✅ 為進入 DevOps 和雲端部署打下基礎

## 📝 如何使用這個專案

```bash
# 進入任一學習階段目錄
cd 01-basics

# 閱讀該階段的 README.md
cat README.md

# 跟隨指引進行實作

# 實驗和修改代碼

# 完成後在 notes.md 記錄心得
```

## 🔗 有用的資源

- [Docker 官方文檔](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Dockerfile 最佳實踐](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Docker Compose 文檔](https://docs.docker.com/compose/)

## 💡 小提示

- 每天花 30-60 分鐘練習，保持連續性比一次長時間學習更有效
- 不要只是複製貼上代碼，理解每一行的作用
- 建議在 Windows 上使用 WSL2 以獲得更好的 Docker 體驗
- 善用 `docker logs`、`docker exec` 等指令進行除錯

---

**開始你的 Docker 學習之旅吧！🚀**
