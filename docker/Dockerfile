# 多阶段构建优化
FROM node:22.17.0-alpine AS build  # 使用 alpine 版本减小镜像大小
WORKDIR /app

# 优化依赖安装
COPY package*.json ./
RUN npm ci --only=production  # 使用 ci 命令提高安装速度

COPY . .
RUN npm run build

# 生产环境
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]