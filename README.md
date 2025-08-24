# AI 陪伴机器人应用

一个具有"可进化人格 + 结构化记忆 + 行动回访"的多模态陪伴 AI 应用。

## 项目特性

- 🤖 **智能对话**: 基于大语言模型的自然语言交互
- 🧠 **结构化记忆**: 可视化记忆管理和检索
- 🎭 **人格成长**: L1-L4阶段式人格进化系统
- 🎯 **目标追踪**: 微行动建议和回访机制
- 🎨 **动画交互**: 启动仪式和情绪反应动画
- 💭 **情绪分析**: 实时情绪识别和响应

## 技术栈

### 前端
- React 18 + TypeScript + Vite
- Ant Design + Framer Motion
- Zustand + React Router v6
- Tailwind CSS + Socket.io

### 后端
- Node.js + Express + TypeScript
- PostgreSQL + Redis + Prisma
- JWT + Socket.io + Winston

### AI/算法
- OpenAI GPT-4 API
- 情绪分析 API
- 向量数据库 (记忆检索)

## 快速开始

### 环境要求
- Node.js 18+
- PostgreSQL 13+
- Redis 6+

### 安装与运行

```bash
# 安装依赖
./scripts/setup.sh

# 启动开发环境
./scripts/dev.sh

# 使用Docker
docker-compose up -d
```

## 项目结构

```
AI-Robot/
├── frontend/     # 前端应用 (React + TypeScript)
├── backend/      # 后端服务 (Node.js + Express)
├── shared/       # 前后端共享代码
├── docs/         # 项目文档
├── scripts/      # 开发脚本
└── res/          # 设计文档
```

## 开发文档

- [API 文档](./docs/api/)
- [部署指南](./docs/deployment/)
- [开发指南](./docs/development/)

## 版本规划

- **v1.0**: 基础对话和记忆功能
- **v1.1**: 人格成长系统
- **v1.2**: 目标追踪和回访
- **v1.3**: 动画交互优化

## License

MIT