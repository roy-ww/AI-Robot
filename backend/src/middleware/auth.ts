import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '@/config/env'
import { AppError, AuthenticatedRequest, JwtPayload } from '@/types'
import { asyncHandler } from './errorHandler'

export const authMiddleware = asyncHandler(
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    let token: string | undefined

    // 从Authorization header获取token
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (!token) {
      throw new AppError('Access denied. No token provided.', 401)
    }

    try {
      // 验证token
      const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload
      
      // TODO: 从数据库获取用户信息
      // const user = await getUserById(decoded.userId)
      // if (!user) {
      //   throw new AppError('User not found', 401)
      // }
      
      // 暂时模拟用户数据
      req.user = {
        id: decoded.userId,
        email: decoded.email,
        username: 'test_user',
        password: '',
        personalityStage: {
          id: '1',
          userId: decoded.userId,
          level: 1,
          name: '初识阶段',
          description: '我们刚刚开始了解彼此',
          unlockedAt: new Date(),
          traits: ['好奇', '友善']
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }

      next()
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        throw new AppError('Invalid token', 401)
      } else if (error instanceof jwt.TokenExpiredError) {
        throw new AppError('Token expired', 401)
      } else {
        throw error
      }
    }
  }
)

export const optionalAuth = asyncHandler(
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    let token: string | undefined

    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload
        // TODO: 获取用户信息
        req.user = {
          id: decoded.userId,
          email: decoded.email,
          username: 'test_user',
          password: '',
          personalityStage: {
            id: '1',
            userId: decoded.userId,
            level: 1,
            name: '初识阶段',
            description: '我们刚刚开始了解彼此',
            unlockedAt: new Date(),
            traits: ['好奇', '友善']
          },
          createdAt: new Date(),
          updatedAt: new Date()
        }
      } catch (error) {
        // 可选认证失败时不抛出错误，继续执行
      }
    }

    next()
  }
)