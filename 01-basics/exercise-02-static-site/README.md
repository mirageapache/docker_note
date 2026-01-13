# 練習 2：靜態網站容器化

## 📝 練習說明

這個練習將教你如何將一個簡單的靜態網站（HTML + CSS + JavaScript）容器化。

## 📂 文件結構

```
exercise-02-static-site/
├── Dockerfile         # Docker 鏡像構建文件
├── .dockerignore      # 指定不需要複製到鏡像的文件
├── index.html         # 主頁面
├── style.css          # 樣式表
├── script.js          # JavaScript 腳本
└── README.md          # 說明文件
```

## 🚀 操作步驟

### 1. 構建 Docker 鏡像

```bash
# 在當前目錄下構建鏡像，標籤為 my-static-site
docker build -t my-static-site .

# 查看構建的鏡像
docker images | grep my-static-site
```

**說明**：
- `-t my-static-site`：為鏡像指定名稱（tag）
- `.`：指定 Dockerfile 所在的目錄（當前目錄）

### 2. 運行容器

```bash
# 運行容器，映射端口
docker run -d -p 8080:80 --name my-website my-static-site

# 查看運行中的容器
docker ps
```

**說明**：
- `-d`：後台運行（detached mode）
- `-p 8080:80`：將主機的 8080 端口映射到容器的 80 端口
- `--name my-website`：為容器指定名稱
- `my-static-site`：使用的鏡像名稱

### 3. 訪問網站

在瀏覽器中打開：`http://localhost:8080`

你應該能看到一個漂亮的網站！

### 4. 查看容器日誌

```bash
# 查看容器的訪問日誌
docker logs my-website

# 實時查看日誌（類似 tail -f）
docker logs -f my-website
```

### 5. 進入容器內部（可選）

```bash
# 進入容器的命令行
docker exec -it my-website sh

# 在容器內查看文件
ls -la /usr/share/nginx/html/

# 查看 Nginx 配置
cat /etc/nginx/nginx.conf

# 退出容器
exit
```

### 6. 停止和刪除容器

```bash
# 停止容器
docker stop my-website

# 刪除容器
docker rm my-website

# 或者強制刪除運行中的容器
docker rm -f my-website
```

### 7. 刪除鏡像（可選）

```bash
# 刪除鏡像
docker rmi my-static-site
```

## 🔍 深入理解 Dockerfile

讓我們逐行解析 Dockerfile：

```dockerfile
# 1. 基礎鏡像
FROM nginx:alpine
# 使用官方的 Nginx Alpine 版本（約 23MB，比標準版小很多）

# 2. 元數據標籤
LABEL maintainer="your-email@example.com"
# 添加維護者信息

# 3. 複製文件
COPY index.html /usr/share/nginx/html/
# 將本地文件複製到容器內的 Nginx 服務目錄

# 4. 暴露端口
EXPOSE 80
# 聲明容器會使用 80 端口（僅為文檔說明，不會實際開放）

# 5. 啟動命令（Nginx 鏡像已包含，此處省略）
# CMD ["nginx", "-g", "daemon off;"]
```

## 📊 鏡像大小對比

```bash
# 查看鏡像大小
docker images my-static-site

# 你會看到鏡像大小約 40-50 MB
# 其中 Nginx Alpine 基礎鏡像約 23 MB
# 你的靜態文件非常小
```

## 🎯 練習挑戰

1. **修改網站內容**
   - 修改 `index.html` 中的文字
   - 重新構建鏡像並運行
   - 觀察變化

2. **添加新頁面**
   - 創建 `about.html`
   - 在 Dockerfile 中添加 COPY 指令
   - 構建並測試

3. **使用不同的端口**
   - 嘗試映射到主機的不同端口（如 3000、9000）
   - 觀察如何訪問

4. **同時運行多個容器**
   ```bash
   docker run -d -p 8081:80 --name website1 my-static-site
   docker run -d -p 8082:80 --name website2 my-static-site
   # 訪問 localhost:8081 和 localhost:8082
   ```

## ✅ 學習檢查點

完成這個練習後，你應該能夠：

- [ ] 撰寫基本的 Dockerfile
- [ ] 理解 FROM、COPY、EXPOSE 等指令的作用
- [ ] 使用 `docker build` 構建鏡像
- [ ] 使用 `docker run` 運行容器並映射端口
- [ ] 理解容器與主機的端口映射
- [ ] 查看容器日誌和進入容器
- [ ] 管理容器生命週期

## 💡 小提示

- **快速清理**：`docker rm -f $(docker ps -aq)` 刪除所有容器（小心使用！）
- **查看鏡像歷史**：`docker history my-static-site` 查看鏡像的構建層級
- **端口被占用**：如果 8080 端口被占用，換用其他端口如 8081、9000 等

## 🐛 常見問題

**Q: 構建時報錯 "unable to prepare context"**
A: 確保在包含 Dockerfile 的目錄下執行命令

**Q: 無法訪問 localhost:8080**
A: 檢查容器是否正在運行（`docker ps`）和端口映射是否正確

**Q: 修改文件後沒有變化**
A: 需要重新構建鏡像並重新運行容器，或使用下一個練習中的 Volume 方式

---

**完成後，繼續：** [練習 3 - Volume 使用](../exercise-03-volume/)
