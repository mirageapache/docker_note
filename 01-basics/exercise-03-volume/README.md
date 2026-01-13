# 練習 3：使用 Volume 實現熱更新

## 📝 練習說明

在開發過程中，每次修改代碼都要重新構建鏡像非常麻煩。使用 Docker Volume（數據卷）可以將主機目錄掛載到容器中，實現文件修改後的即時更新。

## 🎯 學習目標

- 理解 Docker Volume 的概念
- 掌握目錄掛載的使用方法
- 實現開發環境的熱更新

## 📂 文件結構

```
exercise-03-volume/
├── src/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## 🚀 操作步驟

### 方式一：使用 Bind Mount（推薦用於開發）

```bash
# Windows PowerShell
docker run -d -p 8080:80 --name dev-site -v ${PWD}/src:/usr/share/nginx/html nginx:alpine

# Linux/Mac
docker run -d -p 8080:80 --name dev-site -v $(pwd)/src:/usr/share/nginx/html nginx:alpine

# Git Bash on Windows
docker run -d -p 8080:80 --name dev-site -v "$(pwd)/src":/usr/share/nginx/html nginx:alpine
```

**參數說明**：
- `-v ${PWD}/src:/usr/share/nginx/html`：將本地 `src` 目錄掛載到容器的 `/usr/share/nginx/html`
- 左邊是主機路徑，右邊是容器路徑

### 實時更新測試

1. 訪問 `http://localhost:8080`
2. 修改 `src/index.html` 中的內容
3. 刷新瀏覽器，立即看到變化！✨

不需要重新構建鏡像或重啟容器！

### 方式二：使用 Named Volume（推薦用於數據持久化）

```bash
# 創建一個命名卷
docker volume create my-site-data

# 使用命名卷運行容器
docker run -d -p 8080:80 --name prod-site -v my-site-data:/usr/share/nginx/html nginx:alpine

# 將文件複製到容器中（這會保存在 Volume 中）
docker cp src/. prod-site:/usr/share/nginx/html/

# 查看所有卷
docker volume ls

# 查看卷的詳細信息
docker volume inspect my-site-data

# 刪除卷（注意：會刪除數據）
docker volume rm my-site-data
```

## 🔍 兩種 Volume 方式的區別

### Bind Mount（綁定掛載）
- ✅ 可以直接編輯主機上的文件，立即生效
- ✅ 適合開發環境
- ✅ 路徑完全由你控制
- ❌ 依賴主機的目錄結構
- ❌ 跨平台可能有問題（路徑格式不同）

### Named Volume（命名卷）
- ✅ 由 Docker 管理，更安全
- ✅ 適合生產環境和數據持久化
- ✅ 跨平台一致性好
- ✅ 可以在容器之間共享
- ❌ 不能直接在主機上編輯文件
- ❌ 需要通過 `docker cp` 或 `docker exec` 訪問

## 💡 實戰場景

### 場景 1：開發環境

```bash
# 使用 Bind Mount，實現熱更新
docker run -d \
  -p 8080:80 \
  --name frontend-dev \
  -v ${PWD}/src:/usr/share/nginx/html \
  nginx:alpine

# 在編輯器中修改代碼，立即看到效果
```

### 場景 2：同時掛載多個目錄

```bash
# 掛載源代碼和配置文件
docker run -d \
  -p 8080:80 \
  --name custom-nginx \
  -v ${PWD}/src:/usr/share/nginx/html \
  -v ${PWD}/nginx.conf:/etc/nginx/nginx.conf:ro \
  nginx:alpine
```

**`:ro` 表示 read-only（只讀掛載）**

### 場景 3：多個容器共享同一個 Volume

```bash
# 創建共享卷
docker volume create shared-data

# 容器 1 寫入數據
docker run -d --name writer -v shared-data:/data alpine sh -c "echo 'Hello from container 1' > /data/message.txt && sleep infinity"

# 容器 2 讀取數據
docker run --rm -v shared-data:/data alpine cat /data/message.txt
```

## 🎯 練習任務

### 任務 1：基礎熱更新
1. 使用 Bind Mount 運行容器
2. 修改 `src/index.html`，添加你的名字
3. 刷新瀏覽器確認變化
4. 修改 CSS，改變背景顏色

### 任務 2：理解只讀掛載
```bash
# 使用只讀掛載
docker run -d -p 8080:80 --name readonly-site -v ${PWD}/src:/usr/share/nginx/html:ro nginx:alpine

# 嘗試在容器內修改文件（會失敗）
docker exec readonly-site sh -c "echo 'test' > /usr/share/nginx/html/test.txt"
# 會看到錯誤：Read-only file system
```

### 任務 3：數據持久化測試
```bash
# 使用命名卷
docker volume create my-data
docker run -d --name app1 -v my-data:/data alpine sh -c "echo 'persistent data' > /data/file.txt && sleep infinity"

# 刪除容器
docker rm -f app1

# 創建新容器使用同一個卷
docker run --rm -v my-data:/data alpine cat /data/file.txt
# 數據仍然存在！
```

## 📊 Volume 管理命令

```bash
# 列出所有卷
docker volume ls

# 創建卷
docker volume create <volume-name>

# 查看卷詳情
docker volume inspect <volume-name>

# 刪除卷
docker volume rm <volume-name>

# 刪除所有未使用的卷
docker volume prune

# 查看卷的實際存儲位置（Linux）
docker volume inspect <volume-name> | grep Mountpoint
```

## ⚠️ 注意事項

### Windows 路徑問題
```bash
# Windows PowerShell（推薦）
-v ${PWD}/src:/usr/share/nginx/html

# Windows CMD
-v %cd%/src:/usr/share/nginx/html

# Git Bash on Windows
-v "$(pwd)/src":/usr/share/nginx/html

# 絕對路徑（如果相對路徑不work）
-v C:/Users/user/project/src:/usr/share/nginx/html
```

### 權限問題（Linux/Mac）
```bash
# 如果遇到權限問題，可能需要調整文件所有者
sudo chown -R $(id -u):$(id -g) src/
```

## ✅ 學習檢查點

完成這個練習後，你應該能夠：

- [ ] 理解 Volume 和 Bind Mount 的區別
- [ ] 使用 `-v` 掛載本地目錄到容器
- [ ] 實現開發環境的熱更新
- [ ] 管理命名卷（創建、查看、刪除）
- [ ] 理解只讀掛載的用途
- [ ] 實現數據持久化

## 🐛 常見問題

**Q: 修改文件後沒有立即生效**
A: 檢查路徑是否正確，嘗試硬刷新瀏覽器（Ctrl+Shift+R）

**Q: Windows 下路徑掛載失敗**
A: 確保在 Docker Desktop 設置中共享了對應的驅動器

**Q: 找不到 Volume 的實際位置**
A: Windows/Mac 下 Volume 存儲在 Docker VM 內，Linux 下在 `/var/lib/docker/volumes/`

---

**下一步：** [練習 4 - 環境變數與配置](../exercise-04-env/)
