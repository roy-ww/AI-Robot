# AI Robot 开发指南

## 快速开始

### 环境准备

1. **安装 Node.js 18+**
   ```bash
   # 使用 nvm 安装 (推荐)
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   nvm install 18
   nvm use 18
   ```

2. **安装数据库**
   ```bash
   # 使用 Docker (推荐)
   docker-compose up -d postgres redis
   
   # 或本地安装
   # PostgreSQL: https://postgresql.org/download/
   # Redis: https://redis.io/download
   ```

3. **克隆项目**
   ```bash
   git clone <repository-url>
   cd AI-Robot
   ```

### 初始化项目

```bash
# 运行初始化脚本
./scripts/setup.sh

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，设置必要的配置

# 启动开发服务器
./scripts/dev.sh
```

## 项目结构

```
AI-Robot/
├── frontend/                 # 前端应用 (React + TypeScript)
│   ├── src/
│   │   ├── components/      # 组件库
│   │   │   ├── common/     # 通用组件
│   │   │   ├── chat/       # 聊天相关组件
│   │   │   ├── memory/     # 记忆相关组件
│   │   │   ├── ritual/     # 启动仪式组件
│   │   │   └── avatar/     # 头像动画组件
│   │   ├── pages/          # 页面组件
│   │   ├── store/          # 状态管理 (Zustand)
│   │   ├── services/       # API 服务
│   │   ├── hooks/          # 自定义 Hooks
│   │   └── types/          # TypeScript 类型
│   └── public/             # 静态资源
├── backend/                  # 后端服务 (Node.js + Express)
│   ├── src/
│   │   ├── controllers/    # 控制器层
│   │   ├── services/       # 业务逻辑层
│   │   ├── models/         # 数据模型
│   │   ├── routes/         # 路由定义
│   │   ├── middleware/     # 中间件
│   │   ├── config/         # 配置文件
│   │   └── utils/          # 工具函数
│   └── prisma/             # 数据库 Schema
├── shared/                   # 前后端共享代码
│   ├── types/              # 共享类型定义
│   └── constants/          # 共享常量
├── docs/                    # 项目文档
├── scripts/                 # 开发脚本
└── docker-compose.yml       # Docker 配置
```

## 开发流程

### 1. 功能开发

#### 添加新的 API 端点

1. **定义数据模型** (如果需要)
   ```typescript
   // backend/prisma/schema.prisma
   model NewFeature {
     id        String   @id @default(cuid())
     userId    String
     name      String
     createdAt DateTime @default(now())
     
     user User @relation(fields: [userId], references: [id])
     @@map("new_features")
   }
   ```

2. **创建控制器**
   ```typescript
   // backend/src/controllers/newFeature.controller.ts
   export const newFeatureController = {
     create: asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
       // 实现逻辑
     }),
     
     getAll: asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
       // 实现逻辑
     })
   }
   ```

3. **添加路由**
   ```typescript
   // backend/src/routes/newFeature.ts
   import { Router } from 'express'
   import { newFeatureController } from '@/controllers/newFeature.controller'
   
   const router = Router()
   router.post('/', newFeatureController.create)
   router.get('/', newFeatureController.getAll)
   
   export default router
   ```

4. **注册路由**
   ```typescript
   // backend/src/routes/index.ts
   import newFeatureRoutes from './newFeature'
   
   export function setupRoutes(app: Express) {
     app.use(`${API_PREFIX}/new-feature`, newFeatureRoutes)
   }
   ```

#### 添加前端组件

1. **创建组件**
   ```typescript
   // frontend/src/components/newFeature/NewFeatureComponent.tsx
   import React from 'react'
   
   const NewFeatureComponent: React.FC = () => {
     return (
       <div>
         {/* 组件内容 */}
       </div>
     )
   }
   
   export default NewFeatureComponent
   ```

2. **添加API服务**
   ```typescript
   // frontend/src/services/newFeatureService.ts
   import axios from 'axios'
   
   export const newFeatureService = {
     create: async (data: any) => {
       const response = await axios.post('/api/v1/new-feature', data)
       return response.data
     }
   }
   ```

3. **创建状态管理**
   ```typescript
   // frontend/src/store/newFeatureStore.ts
   import { create } from 'zustand'
   
   interface NewFeatureState {
     items: any[]
     isLoading: boolean
     addItem: (item: any) => void
   }
   
   export const useNewFeatureStore = create<NewFeatureState>((set) => ({
     items: [],
     isLoading: false,
     addItem: (item) => set((state) => ({ 
       items: [...state.items, item] 
     }))
   }))
   ```

### 2. 数据库迁移

```bash
# 生成新的迁移
cd backend
npx prisma migrate dev --name add_new_feature

# 应用迁移到生产环境
npx prisma migrate deploy

# 重置数据库 (开发环境)
npx prisma migrate reset
```

### 3. 测试

#### 单元测试

```typescript
// backend/src/controllers/__tests__/newFeature.test.ts
import { newFeatureController } from '../newFeature.controller'

describe('NewFeature Controller', () => {
  it('should create new feature', async () => {
    // 测试逻辑
  })
})
```

#### 集成测试

```typescript
// backend/src/__tests__/integration/newFeature.test.ts
import request from 'supertest'
import { app } from '../../app'

describe('NewFeature API', () => {
  it('should create and retrieve feature', async () => {
    const response = await request(app)
      .post('/api/v1/new-feature')
      .send({ name: 'Test Feature' })
      .expect(201)
    
    expect(response.body.success).toBe(true)
  })
})
```

#### 前端测试

```typescript
// frontend/src/components/__tests__/NewFeatureComponent.test.tsx
import { render, screen } from '@testing-library/react'
import NewFeatureComponent from '../NewFeatureComponent'

test('renders new feature component', () => {
  render(<NewFeatureComponent />)
  const element = screen.getByText(/new feature/i)
  expect(element).toBeInTheDocument()
})
```

## 代码规范

### TypeScript 规范

```typescript
// 使用接口定义类型
interface User {
  id: string
  name: string
  email: string
}

// 使用泛型
interface ApiResponse<T> {
  success: boolean
  data: T
}

// 使用枚举
enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}
```

### React 组件规范

```typescript
// 使用函数组件和 TypeScript
interface Props {
  title: string
  onAction: () => void
}

const MyComponent: React.FC<Props> = ({ title, onAction }) => {
  // 使用 hooks
  const [state, setState] = useState<string>('')
  
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onAction}>Action</button>
    </div>
  )
}

export default MyComponent
```

### API 设计规范

```typescript
// RESTful API 设计
GET    /api/v1/users          // 获取用户列表
GET    /api/v1/users/:id      // 获取特定用户
POST   /api/v1/users          // 创建用户
PUT    /api/v1/users/:id      // 更新用户
DELETE /api/v1/users/:id      // 删除用户

// 错误处理
{
  "success": false,
  "error": "User not found",
  "code": "USER_NOT_FOUND",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

## 工具和插件

### 开发工具

1. **VS Code 扩展**
   - TypeScript Importer
   - Prettier - Code formatter
   - ESLint
   - Prisma
   - REST Client

2. **Chrome 扩展**
   - React Developer Tools
   - Redux DevTools
   - Postman

### 有用的命令

```bash
# 代码格式化
npm run lint:fix

# 类型检查
npm run type-check

# 数据库管理
npx prisma studio

# 查看 API 文档
open http://localhost:3001/api/v1/docs

# 监控日志
tail -f backend/logs/combined.log
```

## 调试技巧

### 后端调试

```typescript
// 使用 VS Code 调试配置
// .vscode/launch.json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Backend",
  "program": "${workspaceFolder}/backend/src/app.ts",
  "outFiles": ["${workspaceFolder}/backend/dist/**/*.js"],
  "runtimeArgs": ["-r", "ts-node/register"]
}
```

### 前端调试

```typescript
// 使用 React DevTools
// 在组件中添加调试信息
useEffect(() => {
  console.log('Component mounted', props)
}, [])

// 使用断点
debugger; // 浏览器会在此处暂停
```

### 数据库调试

```sql
-- 查看慢查询
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;

-- 查看活跃连接
SELECT * FROM pg_stat_activity;
```

## 性能优化

### 前端优化

```typescript
// 代码分割
const LazyComponent = React.lazy(() => import('./LazyComponent'))

// 记忆化
const MemoizedComponent = React.memo(Component)

// 虚拟化长列表
import { FixedSizeList } from 'react-window'
```

### 后端优化

```typescript
// 数据库查询优化
const users = await prisma.user.findMany({
  where: { active: true },
  select: { id: true, name: true }, // 只选择需要的字段
  take: 20, // 限制结果数量
})

// 缓存策略
import { redis } from '@/config/redis'

const getCachedUser = async (id: string) => {
  const cached = await redis.get(`user:${id}`)
  if (cached) return JSON.parse(cached)
  
  const user = await prisma.user.findUnique({ where: { id } })
  await redis.set(`user:${id}`, JSON.stringify(user), 'EX', 3600)
  
  return user
}
```

## 贡献指南

### 提交规范

```bash
# 提交信息格式
<type>(<scope>): <description>

# 示例
feat(chat): add message encryption
fix(auth): resolve token expiration issue
docs(api): update authentication examples
```

### Pull Request 流程

1. Fork 项目
2. 创建功能分支: `git checkout -b feature/new-feature`
3. 提交改动: `git commit -am 'Add new feature'`
4. 推送分支: `git push origin feature/new-feature`
5. 创建 Pull Request

### 代码审查检查清单

- [ ] 代码符合项目规范
- [ ] 添加了必要的测试
- [ ] 更新了相关文档
- [ ] 通过了所有测试
- [ ] 没有安全漏洞

## 常见问题

### Q: 如何添加新的数据库表？
A: 修改 `backend/prisma/schema.prisma`，然后运行 `npx prisma migrate dev`

### Q: 如何处理跨域问题？
A: 后端已配置 CORS，前端开发时使用 Vite 代理

### Q: 如何集成新的第三方服务？
A: 在 `backend/src/services/` 创建服务类，在环境变量中配置 API 密钥

### Q: 如何处理文件上传？
A: 使用 multer 中间件，配置存储路径和文件限制

## 获取帮助

- 📖 查看 [API 文档](../api/)
- 🚀 查看 [部署指南](../deployment/)
- 🐛 报告 Bug: [GitHub Issues]
- 💬 讨论: [GitHub Discussions]
- 📧 联系: development@ai-robot.com