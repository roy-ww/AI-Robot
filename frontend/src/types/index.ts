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

// 人格阶段类型
export interface PersonalityStage {
  level: 1 | 2 | 3 | 4
  name: string
  description: string
  unlockedAt: string
  traits: string[]
}

// 对话相关类型
export interface Conversation {
  id: string
  userId: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}

export interface Message {
  id: string
  conversationId: string
  content: string
  role: 'user' | 'assistant'
  emotion?: EmotionData
  timestamp: string
  metadata?: MessageMetadata
}

export interface MessageMetadata {
  personalityContext?: string
  memoryReferences?: string[]
  actionSuggestion?: ActionSuggestion
}

// 情绪相关类型
export interface EmotionData {
  primary: EmotionType
  intensity: number
  secondary?: EmotionType[]
  confidence: number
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
  type: 'micro' | 'daily' | 'weekly' | 'monthly'
  status: 'pending' | 'in_progress' | 'completed' | 'paused'
  dueDate?: string
  completedAt?: string
  checkIns: CheckIn[]
  createdAt: string
  updatedAt: string
}

export interface CheckIn {
  id: string
  goalId: string
  content: string
  mood: EmotionType
  progress: number
  timestamp: string
}

export interface ActionSuggestion {
  id: string
  title: string
  description: string
  category: 'self_care' | 'productivity' | 'social' | 'health' | 'learning'
  estimatedTime: number
  difficulty: 'easy' | 'medium' | 'hard'
}

// API 响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasNext: boolean
  hasPrev: boolean
}

// 状态管理类型
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  isInitialized: boolean
}

export interface ChatState {
  currentConversation: Conversation | null
  messages: Message[]
  isLoading: boolean
  isTyping: boolean
  error: string | null
}

export interface MemoryState {
  memories: Memory[]
  filteredMemories: Memory[]
  filters: MemoryFilters
  isLoading: boolean
  error: string | null
}

export interface MemoryFilters {
  type?: MemoryType
  tags?: string[]
  dateRange?: [string, string]
  confirmed?: boolean
  search?: string
}

export interface GoalState {
  goals: Goal[]
  activeGoals: Goal[]
  completedGoals: Goal[]
  isLoading: boolean
  error: string | null
}

// Socket.io 事件类型
export interface SocketEvents {
  // 发送事件
  join_room: (userId: string) => void
  send_message: (message: Omit<Message, 'id' | 'timestamp'>) => void
  typing_start: () => void
  typing_stop: () => void
  
  // 接收事件
  message_received: (message: Message) => void
  typing_indicator: (isTyping: boolean) => void
  personality_update: (stage: PersonalityStage) => void
  memory_suggestion: (memory: Omit<Memory, 'id'>) => void
  error: (error: string) => void
}

// 组件 Props 类型
export interface ChatInputProps {
  onSendMessage: (content: string) => void
  isLoading: boolean
  disabled?: boolean
}

export interface MessageListProps {
  messages: Message[]
  isTyping?: boolean
}

export interface MemoryCardProps {
  memory: Memory
  onConfirm?: (memoryId: string) => void
  onEdit?: (memoryId: string, content: string) => void
  onDelete?: (memoryId: string) => void
}

export interface AvatarAnimationProps {
  emotion: EmotionType
  intensity: number
  isActive: boolean
  size?: 'small' | 'medium' | 'large'
}

export interface StartupRitualProps {
  show: boolean
  onComplete: () => void
  personalityStage: PersonalityStage
  recentMemory?: Memory
}