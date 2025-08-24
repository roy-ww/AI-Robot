import { Express } from 'express'
import authRoutes from './auth.js'
import chatRoutes from './chat.js'
import memoryRoutes from './memory.js'
import goalRoutes from './goal.js'
import userRoutes from './user.js'

export function setupRoutes(app: Express) {
  // API路由前缀
  const API_PREFIX = '/api/v1'

  // 认证路由
  app.use(`${API_PREFIX}/auth`, authRoutes)
  
  // 聊天路由
  app.use(`${API_PREFIX}/chat`, chatRoutes)
  
  // 记忆管理路由
  app.use(`${API_PREFIX}/memory`, memoryRoutes)
  
  // 目标管理路由
  app.use(`${API_PREFIX}/goal`, goalRoutes)
  
  // 用户管理路由
  app.use(`${API_PREFIX}/user`, userRoutes)

  // API文档路由（开发环境）
  if (process.env.NODE_ENV === 'development') {
    app.get(`${API_PREFIX}/docs`, (req, res) => {
      res.json({
        message: 'AI Robot API Documentation',
        version: '1.0.0',
        endpoints: {
          auth: `${API_PREFIX}/auth`,
          chat: `${API_PREFIX}/chat`,
          memory: `${API_PREFIX}/memory`,
          goal: `${API_PREFIX}/goal`,
          user: `${API_PREFIX}/user`,
        }
      })
    })
  }
}