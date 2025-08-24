import { Router } from 'express'
import { authController } from '@/controllers/auth.controller'
import { authMiddleware } from '@/middleware/auth'

const router = Router()

// 用户注册
router.post('/register', authController.register)

// 用户登录
router.post('/login', authController.login)

// 刷新token
router.post('/refresh', authController.refreshToken)

// 用户登出
router.post('/logout', authMiddleware, authController.logout)

// 获取当前用户信息
router.get('/me', authMiddleware, authController.getCurrentUser)

// 忘记密码
router.post('/forgot-password', authController.forgotPassword)

// 重置密码
router.post('/reset-password', authController.resetPassword)

export default router