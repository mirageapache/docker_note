# 快速開始指南 🚀

## 前置檢查

在開始之前，請確認你已經安裝了 Docker：

```powershell
# 檢查 Docker 版本
docker --version

# 應該看到類似：Docker version 24.0.0, build...
```

如果還沒安裝，請訪問 [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)

## 第一個 Docker 容器

讓我們立即開始實作！進入第一個練習：

```powershell
# 切換到基礎練習目錄
cd 01-basics/exercise-02-static-site

# 構建你的第一個 Docker 鏡像
docker build -t my-static-site .

# 運行容器
docker run -d -p 8080:80 --name my-website my-static-site

# 在瀏覽器中訪問 http://localhost:8080
```

🎉 **恭喜！你已經成功運行了第一個 Docker 容器！**

## 學習路徑建議

### Week 1-2: 基礎概念
- 📖 閱讀 [01-basics/README.md](01-basics/README.md)
- 🔨 完成練習 1-4
- ⏱️ 預計時間：每天 30-60 分鐘

### Week 3-5: 前端框架
- 📖 閱讀 [02-frameworks/README.md](02-frameworks/README.md)
- 🔨 實作 React/Vue 容器化
- ⏱️ 預計時間：每天 45-90 分鐘

### Week 6: 優化技巧
- 📖 閱讀 [03-optimization/README.md](03-optimization/README.md)
- 🔨 實作多階段構建
- ⏱️ 預計時間：每天 30-60 分鐘

## 有用的命令

```powershell
# 查看運行中的容器
docker ps

# 查看所有容器（包括停止的）
docker ps -a

# 查看容器日誌
docker logs <container-name>

# 停止容器
docker stop <container-name>

# 刪除容器
docker rm <container-name>

# 查看鏡像列表
docker images

# 刪除鏡像
docker rmi <image-name>
```

## 遇到問題？

1. 查看各階段的 README.md 中的「常見問題」部分
2. 使用 `docker logs` 查看容器日誌
3. 在 `notes.md` 中記錄問題和解決方案

## 接下來做什麼？

👉 **開始學習：** [01-basics/README.md](01-basics/README.md)

祝學習順利！🐳
