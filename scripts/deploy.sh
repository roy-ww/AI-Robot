#!/bin/bash

# AI Robot 生产环境部署脚本
# 用于构建和部署生产版本

set -e

echo "🚀 开始部署 AI Robot 到生产环境..."

# 检查必要工具
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，生产部署需要 Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose 未安装"
    exit 1
fi

# 检查环境变量
if [ ! -f .env ]; then
    echo "❌ .env 文件不存在"
    exit 1
fi

# 加载环境变量
source .env

# 检查必要的环境变量
if [ -z "$JWT_SECRET" ]; then
    echo "❌ JWT_SECRET 未设置"
    exit 1
fi

if [ -z "$OPENAI_API_KEY" ]; then
    echo "❌ OPENAI_API_KEY 未设置"
    exit 1
fi

echo "✅ 环境变量检查通过"

# 停止现有服务
echo "🛑 停止现有服务..."
docker-compose down

# 清理旧镜像 (可选)
echo "🧹 清理旧镜像..."
docker system prune -f

# 构建新镜像
echo "🔨 构建应用镜像..."
docker-compose build --no-cache

# 启动数据库服务
echo "🗄️  启动数据库服务..."
docker-compose up -d postgres redis

# 等待数据库启动
echo "⏳ 等待数据库就绪..."
sleep 30

# 运行数据库迁移
echo "🔄 运行数据库迁移..."
docker-compose run --rm backend npx prisma migrate deploy

# 生成 Prisma 客户端
echo "🔧 生成 Prisma 客户端..."
docker-compose run --rm backend npx prisma generate

# 启动所有服务
echo "🚀 启动所有服务..."
docker-compose up -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 30

# 健康检查
echo "🔍 执行健康检查..."

# 检查后端
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ 后端服务健康"
else
    echo "❌ 后端服务异常"
    docker-compose logs backend
    exit 1
fi

# 检查前端
if curl -f http://localhost:3000/health > /dev/null 2>&1; then
    echo "✅ 前端服务健康"
else
    echo "❌ 前端服务异常"
    docker-compose logs frontend
    exit 1
fi

# 检查数据库连接
if docker-compose exec -T postgres pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ 数据库连接正常"
else
    echo "❌ 数据库连接异常"
    exit 1
fi

# 检查 Redis
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis 连接正常"
else
    echo "❌ Redis 连接异常"
    exit 1
fi

echo ""
echo "🎉 部署成功！"
echo ""
echo "📱 应用访问地址:"
echo "- 前端: http://localhost:3000"
echo "- 后端: http://localhost:3001"
echo ""
echo "🛠️  管理命令:"
echo "- 查看服务状态: docker-compose ps"
echo "- 查看日志: docker-compose logs -f [service]"
echo "- 停止服务: docker-compose down"
echo "- 重启服务: docker-compose restart [service]"
echo ""
echo "📊 监控和维护:"
echo "- 数据库备份: ./scripts/backup.sh"
echo "- 查看资源使用: docker stats"
echo "- 清理日志: docker-compose exec backend rm -rf logs/*"
echo ""

# 显示服务状态
echo "📋 当前服务状态:"
docker-compose ps

echo ""
echo "✨ 部署完成！应用现在运行在生产模式。"