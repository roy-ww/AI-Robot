import { Router } from 'express'
import { goalController } from '@/controllers/goal.controller'
import { authMiddleware } from '@/middleware/auth'

const router = Router()

// 所有目标路由都需要认证
router.use(authMiddleware)

// 获取目标列表
router.get('/', goalController.getGoals)

// 获取特定目标
router.get('/:id', goalController.getGoal)

// 创建目标
router.post('/', goalController.createGoal)

// 更新目标
router.put('/:id', goalController.updateGoal)

// 删除目标
router.delete('/:id', goalController.deleteGoal)

// 目标签到
router.post('/:id/checkin', goalController.createCheckIn)

// 获取目标签到历史
router.get('/:id/checkins', goalController.getCheckIns)

// 更新目标状态
router.patch('/:id/status', goalController.updateGoalStatus)

// 获取目标统计
router.get('/stats', goalController.getGoalStats)

// 获取推荐行动
router.get('/actions/suggestions', goalController.getActionSuggestions)

export default router