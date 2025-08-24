#!/bin/bash

# AI Robot 项目初始化脚本
# 用于首次设置开发环境

set -e

echo "🚀 AI Robot 项目初始化开始..."

# 检查必要工具
echo "🔍 检查必要工具..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js 18+ 版本"
    exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//')
REQUIRED_NODE_VERSION="18.0.0"

if [ "$(printf '%s\n' "$REQUIRED_NODE_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_NODE_VERSION" ]; then
    echo "❌ Node.js 版本过低，需要 18.0.0 或更高版本，当前版本: $NODE_VERSION"
    exit 1
fi

echo "✅ Node.js 版本: $NODE_VERSION"

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装"
    exit 1
fi

echo "✅ npm 版本: $(npm -v)"

# 检查 Docker (可选)
if command -v docker &> /dev/null; then
    echo "✅ Docker 版本: $(docker --version)"
else
    echo "⚠️  Docker 未安装 (可选，用于容器化部署)"
fi

# 检查 PostgreSQL (可选)
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL 版本: $(psql --version)"
else
    echo "⚠️  PostgreSQL 未安装 (可选，可使用 Docker 运行)"
fi

# 创建环境变量文件
echo "📄 创建环境变量文件..."

if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ 已创建 .env 文件，请根据需要修改配置"
else
    echo "⚠️  .env 文件已存在，跳过创建"
fi

# 安装后端依赖
echo "📦 安装后端依赖..."
cd backend
npm install
echo "✅ 后端依赖安装完成"

# 生成 Prisma 客户端
echo "🗄️  生成 Prisma 客户端..."
npx prisma generate
echo "✅ Prisma 客户端生成完成"

# 安装前端依赖
echo "📦 安装前端依赖..."
cd ../frontend
npm install
echo "✅ 前端依赖安装完成"

# 回到根目录
cd ..

# 创建必要的目录
echo "📁 创建必要的目录..."
mkdir -p backend/uploads
mkdir -p backend/logs
echo "✅ 目录创建完成"

# 设置脚本执行权限
echo "🔧 设置脚本执行权限..."
chmod +x scripts/*.sh
echo "✅ 脚本权限设置完成"

echo ""
echo "🎉 项目初始化完成！"
echo ""
echo "📋 接下来的步骤："
echo "1. 配置 .env 文件中的环境变量"
echo "2. 启动数据库服务 (PostgreSQL + Redis)"
echo "3. 运行数据库迁移: cd backend && npx prisma migrate dev"
echo "4. 启动开发服务器: ./scripts/dev.sh"
echo ""
echo "💡 提示："
echo "- 使用 Docker: docker-compose up -d"
echo "- 开发模式: ./scripts/dev.sh"
echo "- 生产部署: ./scripts/deploy.sh"
echo ""