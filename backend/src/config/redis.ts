import { createClient } from 'redis'
import { config } from './env'
import { logger } from '@/utils/logger'

export const redisClient = createClient({
  url: config.redis.url,
})

redisClient.on('error', (err) => {
  logger.error('Redis Client Error:', err)
})

redisClient.on('connect', () => {
  logger.info('Connected to Redis')
})

redisClient.on('disconnect', () => {
  logger.warn('Disconnected from Redis')
})

export async function connectRedis() {
  try {
    await redisClient.connect()
    logger.info('Redis connection established')
  } catch (error) {
    logger.error('Failed to connect to Redis:', error)
    throw error
  }
}

export async function disconnectRedis() {
  try {
    await redisClient.disconnect()
    logger.info('Redis connection closed')
  } catch (error) {
    logger.error('Error closing Redis connection:', error)
  }
}

// Redis辅助函数
export const redis = {
  async get(key: string) {
    try {
      return await redisClient.get(key)
    } catch (error) {
      logger.error(`Redis GET error for key ${key}:`, error)
      return null
    }
  },

  async set(key: string, value: string, ttlSeconds?: number) {
    try {
      if (ttlSeconds) {
        return await redisClient.setEx(key, ttlSeconds, value)
      } else {
        return await redisClient.set(key, value)
      }
    } catch (error) {
      logger.error(`Redis SET error for key ${key}:`, error)
      return false
    }
  },

  async del(key: string) {
    try {
      return await redisClient.del(key)
    } catch (error) {
      logger.error(`Redis DEL error for key ${key}:`, error)
      return 0
    }
  },

  async exists(key: string) {
    try {
      return await redisClient.exists(key)
    } catch (error) {
      logger.error(`Redis EXISTS error for key ${key}:`, error)
      return 0
    }
  },

  async expire(key: string, seconds: number) {
    try {
      return await redisClient.expire(key, seconds)
    } catch (error) {
      logger.error(`Redis EXPIRE error for key ${key}:`, error)
      return false
    }
  }
}