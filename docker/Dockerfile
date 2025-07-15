# -------- 1. Builder Stage --------
FROM node:16-alpine AS builder

# 设置工作目录
WORKDIR /app

# 只先拷 package.json 和 lock 文件，加速依赖安装
COPY package*.json ./

# 安装依赖
RUN npm ci

# 拷贝剩余源码并执行构建
COPY . .
RUN npm run build

# -------- 2. Production Stage --------
FROM nginx:stable-alpine

# 把编译产物拷到 Nginx 的默认 html 目录
COPY --from=builder /app/build /usr/share/nginx/html

#（可选）如果你有自定义的 nginx.conf，可以这样拷贝并替换：
# COPY nginx.conf /etc/nginx/nginx.conf

# 对外暴露 80 端口
EXPOSE 80

# 以守护进程方式启动 nginx
CMD ["nginx", "-g", "daemon off;"]