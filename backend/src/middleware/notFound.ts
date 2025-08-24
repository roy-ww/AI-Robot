import { Request, Response, NextFunction } from 'express'
import { AppError } from '@/types'

export function notFound(req: Request, res: Response, next: NextFunction) {
  const error = new AppError(`路由未找到 - ${req.originalUrl}`, 404)
  next(error)
}