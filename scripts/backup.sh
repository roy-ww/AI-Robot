#!/bin/bash

# AI Robot 数据库备份脚本
# 用于备份 PostgreSQL 数据库

set -e

echo "💾 开始数据库备份..."

# 配置
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="ai_robot_backup_${TIMESTAMP}.sql"
BACKUP_PATH="${BACKUP_DIR}/${BACKUP_FILE}"

# 数据库配置 (从环境变量读取)
if [ -f .env ]; then
    source .env
fi

DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_NAME=${DB_NAME:-ai_robot}
DB_USER=${DB_USER:-postgres}

# 创建备份目录
mkdir -p $BACKUP_DIR

echo "📋 备份配置:"
echo "- 数据库: $DB_NAME"
echo "- 主机: $DB_HOST:$DB_PORT"
echo "- 用户: $DB_USER"
echo "- 备份文件: $BACKUP_PATH"

# 检查数据库连接
if ! pg_isready -h $DB_HOST -p $DB_PORT -U $DB_USER > /dev/null 2>&1; then
    echo "❌ 无法连接到数据库"
    echo "💡 如果使用 Docker，请确保服务正在运行: docker-compose ps"
    exit 1
fi

echo "✅ 数据库连接正常"

# 执行备份
echo "⏳ 正在备份数据库..."

if command -v docker-compose &> /dev/null && [ "$(docker-compose ps postgres | grep Up)" ]; then
    # 使用 Docker 备份
    echo "🐳 使用 Docker 进行备份..."
    docker-compose exec -T postgres pg_dump -U $DB_USER $DB_NAME > $BACKUP_PATH
else
    # 使用本地 pg_dump
    echo "💻 使用本地 pg_dump 进行备份..."
    pg_dump -h $DB_HOST -p $DB_PORT -U $DB_USER $DB_NAME > $BACKUP_PATH
fi

if [ $? -eq 0 ]; then
    echo "✅ 备份成功: $BACKUP_PATH"
    
    # 显示备份文件大小
    BACKUP_SIZE=$(du -h $BACKUP_PATH | cut -f1)
    echo "📏 备份文件大小: $BACKUP_SIZE"
    
    # 压缩备份文件
    echo "🗜️  压缩备份文件..."
    gzip $BACKUP_PATH
    COMPRESSED_FILE="${BACKUP_PATH}.gz"
    COMPRESSED_SIZE=$(du -h $COMPRESSED_FILE | cut -f1)
    echo "✅ 压缩完成: ${COMPRESSED_FILE}"
    echo "📏 压缩后大小: $COMPRESSED_SIZE"
    
else
    echo "❌ 备份失败"
    exit 1
fi

# 清理旧备份 (保留最近10个)
echo "🧹 清理旧备份文件..."
BACKUP_COUNT=$(ls -1 $BACKUP_DIR/ai_robot_backup_*.sql.gz 2>/dev/null | wc -l)

if [ $BACKUP_COUNT -gt 10 ]; then
    OLD_BACKUPS=$(ls -1t $BACKUP_DIR/ai_robot_backup_*.sql.gz | tail -n +11)
    for backup in $OLD_BACKUPS; do
        rm "$backup"
        echo "🗑️  删除旧备份: $(basename $backup)"
    done
fi

echo ""
echo "🎉 备份完成！"
echo ""
echo "📋 备份信息:"
echo "- 文件: $COMPRESSED_FILE"
echo "- 大小: $COMPRESSED_SIZE"
echo "- 时间: $(date)"
echo ""
echo "🔄 恢复命令:"
echo "gunzip -c $COMPRESSED_FILE | psql -h $DB_HOST -p $DB_PORT -U $DB_USER $DB_NAME"
echo ""
echo "📁 当前备份列表:"
ls -lht $BACKUP_DIR/ai_robot_backup_*.sql.gz 2>/dev/null | head -5 || echo "暂无备份文件"