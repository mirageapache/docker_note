# 第一階段：Docker 基礎概念與操作

## 🎯 學習目標

- 理解 Docker 的核心概念
- 掌握基本 Docker 指令
- 能夠將靜態網站容器化
- 理解 Dockerfile 的基本結構

## 📚 核心概念

### 1. Docker 三大核心

- **Image（鏡像）**：應用程式的只讀模板，包含運行所需的所有內容
- **Container（容器）**：鏡像的運行實例，是一個隔離的環境
- **Dockerfile**：用來構建鏡像的文本文件，包含一系列指令

### 2. 關鍵概念

- **Registry**：存放鏡像的倉庫（如 Docker Hub）
- **Volume**：持久化數據的機制
- **Port Mapping**：將容器端口映射到主機端口
- **Network**：容器間的網絡通信

## 🚀 實作練習

### 練習 1：運行第一個容器

**目標**：理解容器的基本操作

```bash
# 拉取 nginx 鏡像
docker pull nginx:alpine

# 運行容器
docker run -d -p 8080:80 --name my-nginx nginx:alpine

# 查看運行中的容器
docker ps

# 訪問 http://localhost:8080 查看結果

# 查看容器日誌
docker logs my-nginx

# 停止容器
docker stop my-nginx

# 刪除容器
docker rm my-nginx
```

📁 練習代碼：[`exercise-01/`](exercise-01/)

---

### 練習 2：靜態網站容器化

**目標**：創建第一個 Dockerfile，部署自己的靜態網站

📁 練習代碼：[`exercise-02-static-site/`](exercise-02-static-site/)

**步驟**：
1. 創建簡單的 HTML/CSS/JS 網站
2. 撰寫 Dockerfile
3. 構建鏡像
4. 運行容器

```bash
cd exercise-02-static-site

# 構建鏡像
docker build -t my-static-site .

# 運行容器
docker run -d -p 8080:80 my-static-site

# 訪問網站
# http://localhost:8080
```

---

### 練習 3：使用 Volume 實現熱更新

**目標**：理解數據卷的使用，實現開發時的實時更新

📁 練習代碼：[`exercise-03-volume/`](exercise-03-volume/)

```bash
cd exercise-03-volume

# 使用 volume 掛載本地目錄
docker run -d -p 8080:80 -v ${PWD}/src:/usr/share/nginx/html nginx:alpine

# 修改 src 目錄下的文件，立即在瀏覽器中看到變化
```

---

### 練習 4：環境變數與配置

**目標**：學習如何在容器中使用環境變數

📁 練習代碼：[`exercise-04-env/`](exercise-04-env/)

---

## 📋 常用指令速查表

### 鏡像相關
```bash
docker images                    # 列出所有鏡像
docker pull <image>              # 拉取鏡像
docker build -t <name> .         # 構建鏡像
docker rmi <image>               # 刪除鏡像
docker tag <image> <new-name>    # 標記鏡像
```

### 容器相關
```bash
docker ps                        # 列出運行中的容器
docker ps -a                     # 列出所有容器（包括停止的）
docker run <image>               # 運行容器
docker start <container>         # 啟動容器
docker stop <container>          # 停止容器
docker restart <container>       # 重啟容器
docker rm <container>            # 刪除容器
docker logs <container>          # 查看日誌
docker exec -it <container> sh   # 進入容器終端
```

### 系統相關
```bash
docker system df                 # 查看 Docker 磁盤使用情況
docker system prune              # 清理未使用的資源
docker inspect <container>       # 查看容器詳細信息
```

## 🔍 Dockerfile 基礎指令

```dockerfile
FROM nginx:alpine                # 基礎鏡像
WORKDIR /app                     # 工作目錄
COPY . .                         # 複製文件
RUN npm install                  # 執行命令
EXPOSE 80                        # 暴露端口
CMD ["nginx", "-g", "daemon off;"]  # 容器啟動命令
ENV NODE_ENV=production          # 環境變數
```

## ✅ 檢查清單

完成這個階段後，你應該能夠：

- [ ] 理解 Image 和 Container 的區別
- [ ] 使用 `docker run` 運行容器
- [ ] 撰寫基本的 Dockerfile
- [ ] 使用 `docker build` 構建鏡像
- [ ] 使用端口映射訪問容器服務
- [ ] 使用 Volume 掛載本地目錄
- [ ] 查看容器日誌和進入容器終端
- [ ] 管理容器生命週期（啟動、停止、刪除）

## 📝 學習筆記

請在 [`notes.md`](notes.md) 中記錄你的學習心得和遇到的問題。

## 🎓 進階閱讀

- [Dockerfile 參考文檔](https://docs.docker.com/engine/reference/builder/)
- [Docker 命令行參考](https://docs.docker.com/engine/reference/commandline/cli/)
- [Nginx 官方鏡像](https://hub.docker.com/_/nginx)

---

**完成後，繼續前往：** [`02-frameworks/`](../02-frameworks/)
