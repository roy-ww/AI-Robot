import { Request } from 'express'

// 用户相关类型
export interface User {
  id: string
  email: string
  username: string
  password: string
  avatar?: string
  personalityStage: PersonalityStage
  createdAt: Date
  updatedAt: Date
}

export interface PersonalityStage {
  id: string
  userId: string
  level: 1 | 2 | 3 | 4
  name: string
  description: string
  unlockedAt: Date
  traits: string[]
}

// 对话相关类型
export interface Conversation {
  id: string
  userId: string
  title?: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface Message {
  id: string
  conversationId: string
  content: string
  role: 'user' | 'assistant'
  emotion?: EmotionData
  timestamp: Date
  metadata?: MessageMetadata
}

export interface MessageMetadata {
  personalityContext?: string
  memoryReferences?: string[]
  actionSuggestion?: ActionSuggestion
  processingTime?: number
}

// 情绪相关类型
export interface EmotionData {
  primary: EmotionType
  intensity: number
  secondary?: EmotionType[]
  confidence: number
  timestamp: Date
}

export type EmotionType = 'joy' | 'calm' | 'sad' | 'stress' | 'reflect' | 'neutral'

// 记忆相关类型
export interface Memory {
  id: string
  userId: string
  title: string
  content: string
  type: MemoryType
  tags: string[]
  importance: number
  confirmed: boolean
  source: 'conversation' | 'user_input' | 'system'
  createdAt: Date
  updatedAt: Date
  embedding?: number[]
}

export type MemoryType = 'personal' | 'preference' | 'goal' | 'emotion' | 'event'

// 目标相关类型
export interface Goal {
  id: string
  userId: string
  title: string
  description: string
  type: 'micro' | 'daily' | 'weekly' | 'monthly'
  status: 'pending' | 'in_progress' | 'completed' | 'paused'
  dueDate?: Date
  completedAt?: Date
  checkIns: CheckIn[]
  createdAt: Date
  updatedAt: Date
}

export interface CheckIn {
  id: string
  goalId: string
  content: string
  mood: EmotionType
  progress: number
  timestamp: Date
}

export interface ActionSuggestion {
  id: string
  title: string
  description: string
  category: 'self_care' | 'productivity' | 'social' | 'health' | 'learning'
  estimatedTime: number
  difficulty: 'easy' | 'medium' | 'hard'
}

// API响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  timestamp: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasNext: boolean
  hasPrev: boolean
}

// 认证相关类型
export interface JwtPayload {
  userId: string
  email: string
}

export interface AuthenticatedRequest extends Request {
  user?: User
}

// AI服务相关类型
export interface AIResponse {
  content: string
  emotion?: EmotionData
  memories?: Partial<Memory>[]
  actionSuggestions?: ActionSuggestion[]
  personalityUpdate?: Partial<PersonalityStage>
}

export interface ChatContext {
  user: User
  recentMessages: Message[]
  relevantMemories: Memory[]
  currentEmotion?: EmotionData
  personalityStage: PersonalityStage
}

// Socket事件类型
export interface ServerToClientEvents {
  message_received: (message: Message) => void
  typing_indicator: (isTyping: boolean) => void
  personality_update: (stage: PersonalityStage) => void
  memory_suggestion: (memory: Omit<Memory, 'id'>) => void
  error: (error: string) => void
}

export interface ClientToServerEvents {
  join_room: (userId: string) => void
  send_message: (message: Omit<Message, 'id' | 'timestamp'>) => void
  typing_start: () => void
  typing_stop: () => void
}

// 数据库查询选项
export interface QueryOptions {
  page?: number
  limit?: number
  orderBy?: string
  orderDirection?: 'asc' | 'desc'
  filters?: Record<string, any>
}

// 服务配置类型
export interface DatabaseConfig {
  url: string
  maxConnections?: number
  timeout?: number
}

export interface RedisConfig {
  url: string
  prefix?: string
  ttl?: number
}

export interface AIServiceConfig {
  openaiApiKey: string
  model: string
  temperature?: number
  maxTokens?: number
}

// 中间件类型
export interface ValidationSchema {
  body?: any
  query?: any
  params?: any
}

// 错误类型
export class AppError extends Error {
  statusCode: number
  isOperational: boolean

  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true

    Error.captureStackTrace(this, this.constructor)
  }
}