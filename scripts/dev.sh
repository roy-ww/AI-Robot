#!/bin/bash

# AI Robot 开发环境启动脚本
# 用于启动前后端开发服务器

set -e

echo "🔥 启动 AI Robot 开发环境..."

# 检查环境变量文件
if [ ! -f .env ]; then
    echo "❌ .env 文件不存在，请先运行 ./scripts/setup.sh"
    exit 1
fi

# 加载环境变量
source .env

echo "🌍 环境: ${NODE_ENV:-development}"

# 检查数据库连接
echo "🗄️  检查数据库连接..."

# 检查 PostgreSQL
if ! pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "⚠️  PostgreSQL 未运行，尝试启动 Docker 服务..."
    if command -v docker-compose &> /dev/null; then
        docker-compose up -d postgres redis
        echo "⏳ 等待数据库启动..."
        sleep 10
    else
        echo "❌ PostgreSQL 未运行且 Docker Compose 不可用"
        echo "请手动启动 PostgreSQL 服务或使用 Docker"
        exit 1
    fi
fi

# 检查 Redis
if ! redis-cli ping > /dev/null 2>&1; then
    echo "⚠️  Redis 未运行"
    if [ "$(docker-compose ps redis | grep Up)" ]; then
        echo "✅ Redis 容器正在运行"
    else
        echo "❌ 请启动 Redis 服务"
        exit 1
    fi
else
    echo "✅ Redis 连接正常"
fi

# 运行数据库迁移
echo "🔄 运行数据库迁移..."
cd backend
if ! npx prisma migrate status > /dev/null 2>&1; then
    echo "📊 执行数据库迁移..."
    npx prisma migrate dev --name init
else
    echo "✅ 数据库迁移已是最新"
fi

# 生成 Prisma 客户端
npx prisma generate

cd ..

# 启动后端开发服务器
echo "🖥️  启动后端开发服务器..."
cd backend
npm run dev &
BACKEND_PID=$!

# 等待后端启动
echo "⏳ 等待后端服务启动..."
sleep 5

# 检查后端健康状态
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ 后端服务启动成功 (http://localhost:3001)"
else
    echo "⚠️  后端服务可能仍在启动中..."
fi

cd ..

# 启动前端开发服务器
echo "🌐 启动前端开发服务器..."
cd frontend
npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "🎉 开发环境启动完成！"
echo ""
echo "📱 应用地址:"
echo "- 前端: http://localhost:3000"
echo "- 后端: http://localhost:3001"
echo "- API文档: http://localhost:3001/api/v1/docs"
echo ""
echo "🛠️  开发工具:"
echo "- Prisma Studio: cd backend && npx prisma studio"
echo "- 数据库查看: http://localhost:5555"
echo ""
echo "📋 有用的命令:"
echo "- 查看日志: tail -f backend/logs/combined.log"
echo "- 重启服务: 按 Ctrl+C 停止，然后重新运行此脚本"
echo ""

# 等待用户中断
echo "按 Ctrl+C 停止所有服务..."

# 设置信号处理
cleanup() {
    echo ""
    echo "🛑 停止服务..."
    
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null || true
        echo "✅ 后端服务已停止"
    fi
    
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
        echo "✅ 前端服务已停止"
    fi
    
    echo "👋 开发环境已关闭"
    exit 0
}

trap cleanup SIGINT SIGTERM

# 保持脚本运行
wait