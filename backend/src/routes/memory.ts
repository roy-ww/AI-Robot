import { Router } from 'express'
import { memoryController } from '@/controllers/memory.controller'
import { authMiddleware } from '@/middleware/auth'

const router = Router()

// 所有记忆路由都需要认证
router.use(authMiddleware)

// 获取记忆列表
router.get('/', memoryController.getMemories)

// 获取特定记忆
router.get('/:id', memoryController.getMemory)

// 创建记忆
router.post('/', memoryController.createMemory)

// 更新记忆
router.put('/:id', memoryController.updateMemory)

// 确认记忆
router.post('/:id/confirm', memoryController.confirmMemory)

// 删除记忆
router.delete('/:id', memoryController.deleteMemory)

// 搜索记忆
router.get('/search', memoryController.searchMemories)

// 获取记忆统计
router.get('/stats', memoryController.getMemoryStats)

// 批量确认记忆
router.post('/batch/confirm', memoryController.batchConfirmMemories)

// 批量删除记忆
router.delete('/batch', memoryController.batchDeleteMemories)

export default router