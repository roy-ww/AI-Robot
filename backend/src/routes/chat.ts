import { Router } from 'express'
import { chatController } from '@/controllers/chat.controller'
import { authMiddleware } from '@/middleware/auth'

const router = Router()

// 所有聊天路由都需要认证
router.use(authMiddleware)

// 获取对话列表
router.get('/conversations', chatController.getConversations)

// 获取特定对话
router.get('/conversations/:id', chatController.getConversation)

// 创建新对话
router.post('/conversations', chatController.createConversation)

// 删除对话
router.delete('/conversations/:id', chatController.deleteConversation)

// 发送消息（REST API方式，主要用于测试）
router.post('/conversations/:id/messages', chatController.sendMessage)

// 获取对话消息
router.get('/conversations/:id/messages', chatController.getMessages)

// 获取情绪分析历史
router.get('/emotions', chatController.getEmotions)

// 获取对话统计
router.get('/stats', chatController.getChatStats)

export default router