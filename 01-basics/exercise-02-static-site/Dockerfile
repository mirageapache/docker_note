# 使用官方 Nginx 作為基礎鏡像（Alpine 版本更小更快）
FROM nginx:alpine

# 設置維護者信息（可選）
LABEL maintainer="your-email@example.com"
LABEL description="My first Docker static website"

# 複製網站文件到 Nginx 的默認服務目錄
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# 暴露 80 端口
EXPOSE 80

# Nginx 鏡像已經有默認的 CMD，所以這裡不需要特別指定
# 默認命令是：CMD ["nginx", "-g", "daemon off;"]
