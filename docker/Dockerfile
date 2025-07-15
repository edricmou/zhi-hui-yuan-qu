# 使用 Node.js 官方镜像 22.17.0 作为基础镜像
FROM node:22.17.0 AS build

# 设置工作目录
WORKDIR /app

# 将 package.json 和 package-lock.json 复制到容器中
COPY package*.json ./

# 安装项目依赖
RUN npm install

# 将项目源代码复制到容器中
COPY . .

# 构建 React 应用
RUN npm run build

# 使用 nginx 来托管生产环境的静态文件
FROM nginx:alpine

# 复制构建好的 React 应用到 nginx 的默认目录
COPY --from=build /app/build /usr/share/nginx/html

# 暴露 80 端口
EXPOSE 80

# 启动 nginx 服务
CMD ["nginx", "-g", "daemon off;"]
