import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import { config } from './env'
import { logger } from '@/utils/logger'
import type { ClientToServerEvents, ServerToClientEvents, JwtPayload } from '@/types'

export function setupSocket(io: Server<ClientToServerEvents, ServerToClientEvents>) {
  // Socket认证中间件
  io.use((socket, next) => {
    const token = socket.handshake.auth.token
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'))
    }

    try {
      const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload
      socket.data.userId = decoded.userId
      socket.data.email = decoded.email
      next()
    } catch (error) {
      logger.error('Socket authentication error:', error)
      next(new Error('Authentication error: Invalid token'))
    }
  })

  io.on('connection', (socket) => {
    const userId = socket.data.userId
    logger.info(`User ${userId} connected to socket`)

    // 用户加入自己的房间
    socket.on('join_room', (roomUserId) => {
      if (roomUserId === userId) {
        socket.join(`user:${userId}`)
        logger.info(`User ${userId} joined room user:${userId}`)
      }
    })

    // 发送消息
    socket.on('send_message', async (messageData) => {
      try {
        logger.info(`Message from user ${userId}:`, messageData.content)
        
        // TODO: 处理消息逻辑
        // 1. 保存消息到数据库
        // 2. 调用AI服务生成回复
        // 3. 分析情绪和提取记忆
        // 4. 发送回复消息
        
        // 暂时的回复逻辑
        const aiResponse = {
          id: `msg_${Date.now()}`,
          conversationId: messageData.conversationId,
          content: `我收到了你的消息: "${messageData.content}"。这是一个测试回复。`,
          role: 'assistant' as const,
          timestamp: new Date(),
        }

        // 发送AI回复
        socket.emit('message_received', aiResponse)
        
      } catch (error) {
        logger.error('Error processing message:', error)
        socket.emit('error', 'Failed to process message')
      }
    })

    // 打字指示器
    socket.on('typing_start', () => {
      socket.to(`user:${userId}`).emit('typing_indicator', true)
    })

    socket.on('typing_stop', () => {
      socket.to(`user:${userId}`).emit('typing_indicator', false)
    })

    // 断开连接
    socket.on('disconnect', (reason) => {
      logger.info(`User ${userId} disconnected: ${reason}`)
    })

    // 错误处理
    socket.on('error', (error) => {
      logger.error(`Socket error for user ${userId}:`, error)
    })
  })

  // 全局错误处理
  io.engine.on('connection_error', (err) => {
    logger.error('Socket.IO connection error:', {
      req: err.req,
      code: err.code,
      message: err.message,
      context: err.context,
    })
  })

  logger.info('Socket.IO server configured')
  return io
}