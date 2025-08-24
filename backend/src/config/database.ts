import { PrismaClient } from '@prisma/client'
import { logger } from '@/utils/logger'

// 扩展Prisma客户端类型
declare global {
  var __prisma: PrismaClient | undefined
}

// 创建Prisma客户端实例
const createPrismaClient = () => {
  return new PrismaClient({
    log: ['warn', 'error'],
  })
}

// 在开发环境中复用连接，避免热重载时创建过多连接
const prisma = globalThis.__prisma || createPrismaClient()

if (process.env.NODE_ENV === 'development') {
  globalThis.__prisma = prisma
}

// 优雅关闭
async function disconnectPrisma() {
  await prisma.$disconnect()
  logger.info('Prisma client disconnected')
}

process.on('beforeExit', disconnectPrisma)
process.on('SIGINT', disconnectPrisma)
process.on('SIGTERM', disconnectPrisma)

export { prisma }
export default prisma