// 前后端共享的核心类型定义

// API 响应格式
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

// 用户相关类型
export interface User {
  id: string
  email: string
  username: string
  avatar?: string
  personalityStage: PersonalityStage
  createdAt: string
  updatedAt: string
}

export interface PersonalityStage {
  id: string
  userId: string
  level: 1 | 2 | 3 | 4
  name: string
  description: string
  traits: string[]
  unlockedAt: string
  isActive: boolean
}

// 对话相关类型
export interface Conversation {
  id: string
  userId: string
  title?: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}

export interface Message {
  id: string
  conversationId: string
  userId: string
  content: string
  role: 'user' | 'assistant'
  timestamp: string
  personalityContext?: string
  memoryReferences?: string[]
  processingTime?: number
}

// 情绪相关类型
export interface EmotionData {
  id: string
  messageId?: string
  userId: string
  primary: EmotionType
  intensity: number
  secondary?: EmotionType[]
  confidence: number
  timestamp: string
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
  createdAt: string
  updatedAt: string
}

export type MemoryType = 'personal' | 'preference' | 'goal' | 'emotion' | 'event'

// 目标相关类型
export interface Goal {
  id: string
  userId: string
  title: string
  description: string
  type: GoalType
  status: GoalStatus
  dueDate?: string
  completedAt?: string
  checkIns: CheckIn[]
  createdAt: string
  updatedAt: string
}

export type GoalType = 'micro' | 'daily' | 'weekly' | 'monthly'
export type GoalStatus = 'pending' | 'in_progress' | 'completed' | 'paused'

export interface CheckIn {
  id: string
  goalId: string
  userId: string
  content: string
  mood: EmotionType
  progress: number
  timestamp: string
}

export interface ActionSuggestion {
  id: string
  title: string
  description: string
  category: ActionCategory
  estimatedTime: number
  difficulty: Difficulty
  createdAt: string
  updatedAt: string
}

export type ActionCategory = 'self_care' | 'productivity' | 'social' | 'health' | 'learning'
export type Difficulty = 'easy' | 'medium' | 'hard'

// 用户设置类型
export interface UserSettings {
  id: string
  userId: string
  enableStartupRitual: boolean
  enablePersonalityUpdate: boolean
  enableMemoryConfirm: boolean
  enablePushNotifications: boolean
  enableEmailNotifications: boolean
  dataEncryption: boolean
  allowAnalytics: boolean
  createdAt: string
  updatedAt: string
}

// Socket.io 事件类型
export interface ServerToClientEvents {
  message_received: (message: Message) => void
  typing_indicator: (data: { isTyping: boolean; userId: string }) => void
  personality_update: (stage: PersonalityStage) => void
  memory_suggestion: (memory: Omit<Memory, 'id'>) => void
  error: (error: { message: string; code?: string }) => void
  emotion_update: (emotion: EmotionData) => void
  goal_update: (goal: Goal) => void
}

export interface ClientToServerEvents {
  join_room: (userId: string) => void
  send_message: (message: {
    conversationId: string
    content: string
    role: 'user'
  }) => void
  typing_start: (data: { conversationId: string }) => void
  typing_stop: (data: { conversationId: string }) => void
  disconnect: () => void
}

// 请求/响应DTO类型
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
  refreshToken?: string
}

export interface RegisterRequest {
  email: string
  username: string
  password: string
}

export interface CreateConversationRequest {
  title?: string
}

export interface SendMessageRequest {
  content: string
}

export interface CreateMemoryRequest {
  title: string
  content: string
  type: MemoryType
  tags: string[]
  importance?: number
}

export interface UpdateMemoryRequest {
  title?: string
  content?: string
  tags?: string[]
  importance?: number
}

export interface CreateGoalRequest {
  title: string
  description: string
  type: GoalType
  dueDate?: string
}

export interface UpdateGoalRequest {
  title?: string
  description?: string
  type?: GoalType
  status?: GoalStatus
  dueDate?: string
}

export interface CreateCheckInRequest {
  content: string
  mood: EmotionType
  progress: number
}

export interface UpdateUserProfileRequest {
  username?: string
  avatar?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface UpdateUserSettingsRequest {
  enableStartupRitual?: boolean
  enablePersonalityUpdate?: boolean
  enableMemoryConfirm?: boolean
  enablePushNotifications?: boolean
  enableEmailNotifications?: boolean
  dataEncryption?: boolean
  allowAnalytics?: boolean
}

// 查询参数类型
export interface PaginationParams {
  page?: number
  limit?: number
}

export interface MemoryFilters extends PaginationParams {
  type?: MemoryType
  tags?: string[]
  confirmed?: boolean
  search?: string
  dateRange?: [string, string]
}

export interface GoalFilters extends PaginationParams {
  type?: GoalType
  status?: GoalStatus
  dateRange?: [string, string]
}

export interface ConversationFilters extends PaginationParams {
  dateRange?: [string, string]
}

export interface MessageFilters extends PaginationParams {
  role?: 'user' | 'assistant'
  dateRange?: [string, string]
}

// 统计数据类型
export interface ChatStats {
  totalConversations: number
  totalMessages: number
  avgMessagesPerDay: number
  emotionDistribution: Record<EmotionType, number>
  personalityProgress: {
    currentLevel: number
    nextLevelProgress: number
    totalInteractions: number
  }
}

export interface MemoryStats {
  totalMemories: number
  confirmedMemories: number
  memoryTypeDistribution: Record<MemoryType, number>
  averageImportance: number
}

export interface GoalStats {
  totalGoals: number
  completedGoals: number
  activeGoals: number
  completionRate: number
  goalTypeDistribution: Record<GoalType, number>
}

export interface UserActivity {
  dailyInteractions: Array<{
    date: string
    messageCount: number
    emotionSummary: EmotionType
  }>
  weeklyProgress: {
    goalsCompleted: number
    memoriesConfirmed: number
    personalityGrowth: number
  }
  monthlyTrends: {
    emotionTrends: Record<EmotionType, number[]>
    activityTrends: number[]
  }
}

// 错误类型
export interface ApiError {
  code: string
  message: string
  details?: any
  timestamp: string
}

// 验证错误类型
export interface ValidationError {
  field: string
  message: string
  value?: any
}