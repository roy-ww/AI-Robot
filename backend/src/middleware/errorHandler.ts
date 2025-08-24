import { Request, Response, NextFunction } from 'express'
import { logger } from '@/utils/logger'
import { AppError } from '@/types'
import { config } from '@/config/env'

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  })

  // 如果响应已经发送，交给Express默认错误处理器
  if (res.headersSent) {
    return next(error)
  }

  let statusCode = 500
  let message = 'Internal Server Error'

  if (error instanceof AppError) {
    statusCode = error.statusCode
    message = error.message
  } else if (error.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation Error'
  } else if (error.name === 'UnauthorizedError') {
    statusCode = 401
    message = 'Unauthorized'
  } else if (error.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid token'
  } else if (error.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Token expired'
  }

  const errorResponse = {
    success: false,
    error: message,
    timestamp: new Date().toISOString(),
    ...(config.nodeEnv === 'development' && {
      stack: error.stack,
      details: error.message,
    }),
  }

  res.status(statusCode).json(errorResponse)
}

export function notFound(req: Request, res: Response, next: NextFunction) {
  const error = new AppError(`Not Found - ${req.originalUrl}`, 404)
  next(error)
}

// 异步错误包装器
export function asyncHandler(fn: Function) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}