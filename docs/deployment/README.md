# AI Robot 部署指南

## 概览

AI Robot 支持多种部署方式，包括 Docker 容器化部署、传统服务器部署等。推荐使用 Docker 进行生产环境部署。

## 环境要求

### 最低配置
- **CPU**: 2核心
- **内存**: 4GB RAM
- **存储**: 20GB 可用空间
- **网络**: 稳定的互联网连接

### 推荐配置
- **CPU**: 4核心
- **内存**: 8GB RAM
- **存储**: 50GB SSD
- **网络**: 高速互联网连接

### 软件依赖
- **Docker**: 20.10+
- **Docker Compose**: 2.0+
- **Node.js**: 18.0+ (非Docker部署)
- **PostgreSQL**: 13+ (非Docker部署)
- **Redis**: 6+ (非Docker部署)

## Docker 部署 (推荐)

### 1. 准备环境

```bash
# 克隆项目
git clone <repository-url>
cd AI-Robot

# 复制环境变量文件
cp .env.example .env
```

### 2. 配置环境变量

编辑 `.env` 文件，设置必要的环境变量：

```bash
# 必需配置
JWT_SECRET=your-super-secret-jwt-key-here
OPENAI_API_KEY=your-openai-api-key

# 数据库配置 (Docker自动配置)
DATABASE_URL=postgresql://postgres:postgres123@postgres:5432/ai_robot?schema=public
REDIS_URL=redis://redis:6379

# 可选配置
NODE_ENV=production
FRONTEND_URL=http://localhost:3000
```

### 3. 启动服务

```bash
# 构建并启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

### 4. 初始化数据库

```bash
# 运行数据库迁移
docker-compose exec backend npx prisma migrate deploy

# 生成 Prisma 客户端
docker-compose exec backend npx prisma generate
```

### 5. 验证部署

访问以下地址验证部署：
- 前端应用: http://localhost:3000
- 后端健康检查: http://localhost:3001/health
- API文档: http://localhost:3001/api/v1/docs

## 传统服务器部署

### 1. 安装依赖

```bash
# 安装 Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# 安装 Redis
sudo apt install redis-server

# 安装 PM2 (进程管理器)
npm install -g pm2
```

### 2. 配置数据库

```bash
# 创建数据库用户和数据库
sudo -u postgres psql
postgres=# CREATE USER ai_robot WITH PASSWORD 'your_password';
postgres=# CREATE DATABASE ai_robot OWNER ai_robot;
postgres=# GRANT ALL PRIVILEGES ON DATABASE ai_robot TO ai_robot;
postgres=# \q
```

### 3. 部署应用

```bash
# 克隆项目
git clone <repository-url>
cd AI-Robot

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件设置数据库连接等配置

# 安装依赖
cd backend && npm install
cd ../frontend && npm install

# 构建前端
npm run build

# 运行数据库迁移
cd ../backend
npx prisma migrate deploy
npx prisma generate

# 构建后端
npm run build
```

### 4. 启动服务

```bash
# 使用 PM2 启动后端
pm2 start dist/app.js --name "ai-robot-backend"

# 配置 Nginx 为前端服务
sudo cp ../deployment/nginx.conf /etc/nginx/sites-available/ai-robot
sudo ln -s /etc/nginx/sites-available/ai-robot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 生产环境优化

### 1. 安全配置

```bash
# 设置防火墙
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable

# 配置 SSL 证书 (使用 Let's Encrypt)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### 2. 监控和日志

```bash
# 设置日志轮转
sudo nano /etc/logrotate.d/ai-robot

# 监控服务状态
pm2 monit

# 设置自动重启
pm2 startup
pm2 save
```

### 3. 数据库优化

```sql
-- PostgreSQL 性能优化
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
SELECT pg_reload_conf();
```

### 4. 备份策略

```bash
# 设置自动备份
crontab -e

# 添加每日备份任务
0 2 * * * /path/to/AI-Robot/scripts/backup.sh >> /var/log/ai-robot-backup.log 2>&1
```

## 负载均衡和扩容

### 1. 多实例部署

```yaml
# docker-compose.scale.yml
version: '3.8'
services:
  backend:
    scale: 3
  
  nginx-lb:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx-lb.conf:/etc/nginx/nginx.conf
```

### 2. 数据库集群

```bash
# 配置 PostgreSQL 主从复制
# 详细配置请参考 PostgreSQL 官方文档
```

### 3. Redis 集群

```bash
# 配置 Redis 集群
# 详细配置请参考 Redis 官方文档
```

## 监控和维护

### 1. 健康检查

```bash
# 应用健康检查
curl -f http://localhost:3001/health

# 数据库连接检查
docker-compose exec postgres pg_isready

# Redis 连接检查
docker-compose exec redis redis-cli ping
```

### 2. 性能监控

推荐使用以下工具：
- **应用监控**: PM2 监控、New Relic
- **服务器监控**: Prometheus + Grafana
- **日志分析**: ELK Stack
- **错误追踪**: Sentry

### 3. 定期维护

```bash
# 清理 Docker 镜像
docker system prune -f

# 数据库维护
docker-compose exec postgres psql -U postgres -c "VACUUM ANALYZE;"

# 日志清理
docker-compose exec backend find logs/ -name "*.log" -mtime +30 -delete
```

## 故障排除

### 常见问题

1. **数据库连接失败**
   ```bash
   # 检查数据库状态
   docker-compose logs postgres
   
   # 重启数据库
   docker-compose restart postgres
   ```

2. **Redis 连接失败**
   ```bash
   # 检查 Redis 状态
   docker-compose logs redis
   
   # 清空 Redis 数据
   docker-compose exec redis redis-cli FLUSHALL
   ```

3. **前端无法访问后端**
   ```bash
   # 检查网络连接
   docker-compose exec frontend ping backend
   
   # 检查端口映射
   docker-compose ps
   ```

4. **AI 服务错误**
   ```bash
   # 检查 OpenAI API 密钥
   echo $OPENAI_API_KEY
   
   # 查看后端日志
   docker-compose logs backend | grep -i openai
   ```

### 日志位置

- **应用日志**: `backend/logs/`
- **Docker 日志**: `docker-compose logs [service]`
- **系统日志**: `/var/log/syslog`
- **Nginx 日志**: `/var/log/nginx/`

## 回滚策略

```bash
# 保存当前版本
docker-compose down
docker tag ai-robot-backend:latest ai-robot-backend:backup
docker tag ai-robot-frontend:latest ai-robot-frontend:backup

# 回滚到前一版本
git checkout <previous-commit>
docker-compose build
docker-compose up -d

# 如果需要回滚数据库
gunzip -c backups/ai_robot_backup_YYYYMMDD_HHMMSS.sql.gz | \
  docker-compose exec -T postgres psql -U postgres ai_robot
```

## 联系支持

如果遇到部署问题，请：
1. 查看 [故障排除文档](./troubleshooting.md)
2. 提交 Issue 到项目仓库
3. 联系技术支持团队