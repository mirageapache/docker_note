# ================================
# Stage 1: Build 階段
# ================================
FROM node:18-alpine AS builder

WORKDIR /app

# 複製 package 文件
COPY package*.json ./

# 安裝依賴（只安裝生產依賴）
RUN npm ci --only=production

# 複製源代碼
COPY . .

# 構建生產版本
RUN npm run build

# ================================
# Stage 2: Production 階段
# ================================
FROM nginx:alpine

# 從 builder 階段複製構建產物
COPY --from=builder /app/dist /usr/share/nginx/html

# 複製自定義 Nginx 配置（可選）
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露 80 端口
EXPOSE 80

# 啟動 Nginx
CMD ["nginx", "-g", "daemon off;"]
