import { Router } from 'express'
import { userController } from '@/controllers/user.controller'
import { authMiddleware } from '@/middleware/auth'

const router = Router()

// 所有用户路由都需要认证
router.use(authMiddleware)

// 获取用户个人资料
router.get('/profile', userController.getProfile)

// 更新用户个人资料
router.put('/profile', userController.updateProfile)

// 更新头像
router.post('/avatar', userController.updateAvatar)

// 更改密码
router.put('/password', userController.changePassword)

// 获取人格阶段信息
router.get('/personality', userController.getPersonalityStage)

// 人格阶段升级
router.post('/personality/upgrade', userController.upgradePersonality)

// 获取用户设置
router.get('/settings', userController.getSettings)

// 更新用户设置
router.put('/settings', userController.updateSettings)

// 获取用户活动统计
router.get('/activity', userController.getActivity)

// 删除用户账户
router.delete('/account', userController.deleteAccount)

// 导出用户数据
router.get('/export', userController.exportData)

export default router