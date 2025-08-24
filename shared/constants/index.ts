// 前后端共享的常量定义

// 人格阶段常量
export const PERSONALITY_STAGES = {
  L1: {
    level: 1,
    name: '初识阶段',
    description: '我们刚刚开始了解彼此，一切都很新鲜',
    traits: ['好奇', '友善', '谨慎'],
    color: '#87CEEB',
    unlockConditions: {
      conversationCount: 0,
      emotionDepth: 0,
      memoryCount: 0
    }
  },
  L2: {
    level: 2,
    name: '熟悉阶段',
    description: '我开始了解你的喜好和习惯',
    traits: ['关心', '理解', '支持'],
    color: '#FFE066',
    unlockConditions: {
      conversationCount: 10,
      emotionDepth: 3,
      memoryCount: 5
    }
  },
  L3: {
    level: 3,
    name: '信任阶段',
    description: '我们之间建立了深度的信任关系',
    traits: ['深度理解', '情感共鸣', '智慧'],
    color: '#DDA0DD',
    unlockConditions: {
      conversationCount: 30,
      emotionDepth: 7,
      memoryCount: 15
    }
  },
  L4: {
    level: 4,
    name: '伙伴阶段',
    description: '我们是最好的朋友和成长伙伴',
    traits: ['深度洞察', '成长引导', '无条件支持'],
    color: '#FF6B6B',
    unlockConditions: {
      conversationCount: 100,
      emotionDepth: 10,
      memoryCount: 50
    }
  }
} as const

// 情绪类型常量
export const EMOTION_TYPES = {
  JOY: 'joy',
  CALM: 'calm',
  SAD: 'sad',
  STRESS: 'stress',
  REFLECT: 'reflect',
  NEUTRAL: 'neutral'
} as const

export const EMOTION_CONFIG = {
  joy: {
    label: '快乐',
    color: '#FFE066',
    description: '开心、兴奋、愉悦的情绪'
  },
  calm: {
    label: '平静',
    color: '#87CEEB',
    description: '放松、宁静、安详的情绪'
  },
  sad: {
    label: '悲伤',
    color: '#9394D3',
    description: '难过、失落、忧郁的情绪'
  },
  stress: {
    label: '焦虑',
    color: '#FF6B6B',
    description: '紧张、担心、压力的情绪'
  },
  reflect: {
    label: '思考',
    color: '#DDA0DD',
    description: '深思、反省、沉思的情绪'
  },
  neutral: {
    label: '中性',
    color: '#E5E7EB',
    description: '平常、中性的情绪状态'
  }
} as const

// 记忆类型常量
export const MEMORY_TYPES = {
  PERSONAL: 'personal',
  PREFERENCE: 'preference',
  GOAL: 'goal',
  EMOTION: 'emotion',
  EVENT: 'event'
} as const

export const MEMORY_CONFIG = {
  personal: {
    label: '个人信息',
    color: 'blue',
    description: '关于用户的基本信息和背景'
  },
  preference: {
    label: '偏好习惯',
    color: 'green',
    description: '用户的喜好、习惯和偏好'
  },
  goal: {
    label: '目标相关',
    color: 'orange',
    description: '与用户目标和计划相关的信息'
  },
  emotion: {
    label: '情绪状态',
    color: 'purple',
    description: '用户的情绪状态和感受'
  },
  event: {
    label: '重要事件',
    color: 'cyan',
    description: '重要的事件和经历'
  }
} as const

// 目标类型常量
export const GOAL_TYPES = {
  MICRO: 'micro',
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly'
} as const

export const GOAL_CONFIG = {
  micro: {
    label: '微目标',
    color: 'green',
    description: '可以在几分钟到几小时内完成的小目标',
    maxDuration: 1 // 天
  },
  daily: {
    label: '每日目标',
    color: 'blue',
    description: '每天需要完成或坚持的目标',
    maxDuration: 1 // 天
  },
  weekly: {
    label: '每周目标',
    color: 'orange',
    description: '一周内需要完成的目标',
    maxDuration: 7 // 天
  },
  monthly: {
    label: '每月目标',
    color: 'purple',
    description: '一个月内需要完成的目标',
    maxDuration: 30 // 天
  }
} as const

// 目标状态常量
export const GOAL_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  PAUSED: 'paused'
} as const

export const GOAL_STATUS_CONFIG = {
  pending: {
    label: '待开始',
    color: 'default',
    description: '还未开始的目标'
  },
  in_progress: {
    label: '进行中',
    color: 'processing',
    description: '正在进行的目标'
  },
  completed: {
    label: '已完成',
    color: 'success',
    description: '已经完成的目标'
  },
  paused: {
    label: '暂停',
    color: 'warning',
    description: '暂时停止的目标'
  }
} as const

// 行动建议类别常量
export const ACTION_CATEGORIES = {
  SELF_CARE: 'self_care',
  PRODUCTIVITY: 'productivity',
  SOCIAL: 'social',
  HEALTH: 'health',
  LEARNING: 'learning'
} as const

export const ACTION_CATEGORY_CONFIG = {
  self_care: {
    label: '自我关怀',
    color: 'pink',
    description: '关爱自己，调节情绪的活动'
  },
  productivity: {
    label: '效率提升',
    color: 'blue',
    description: '提高工作和学习效率的活动'
  },
  social: {
    label: '社交互动',
    color: 'green',
    description: '与他人互动交流的活动'
  },
  health: {
    label: '健康生活',
    color: 'red',
    description: '促进身心健康的活动'
  },
  learning: {
    label: '学习成长',
    color: 'purple',
    description: '学习新知识和技能的活动'
  }
} as const

// 难度等级常量
export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
} as const

export const DIFFICULTY_CONFIG = {
  easy: {
    label: '简单',
    color: 'green',
    description: '容易完成，不需要太多努力'
  },
  medium: {
    label: '中等',
    color: 'orange',
    description: '需要一定努力和时间'
  },
  hard: {
    label: '困难',
    color: 'red',
    description: '需要较大努力和坚持'
  }
} as const

// API相关常量
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    LOGOUT: '/api/v1/auth/logout',
    REFRESH: '/api/v1/auth/refresh',
    ME: '/api/v1/auth/me'
  },
  CHAT: {
    CONVERSATIONS: '/api/v1/chat/conversations',
    MESSAGES: '/api/v1/chat/conversations/:id/messages',
    EMOTIONS: '/api/v1/chat/emotions',
    STATS: '/api/v1/chat/stats'
  },
  MEMORY: {
    BASE: '/api/v1/memory',
    SEARCH: '/api/v1/memory/search',
    STATS: '/api/v1/memory/stats',
    BATCH_CONFIRM: '/api/v1/memory/batch/confirm',
    BATCH_DELETE: '/api/v1/memory/batch'
  },
  GOAL: {
    BASE: '/api/v1/goal',
    CHECKIN: '/api/v1/goal/:id/checkin',
    STATS: '/api/v1/goal/stats',
    SUGGESTIONS: '/api/v1/goal/actions/suggestions'
  },
  USER: {
    PROFILE: '/api/v1/user/profile',
    AVATAR: '/api/v1/user/avatar',
    PASSWORD: '/api/v1/user/password',
    PERSONALITY: '/api/v1/user/personality',
    SETTINGS: '/api/v1/user/settings',
    ACTIVITY: '/api/v1/user/activity',
    EXPORT: '/api/v1/user/export'
  }
} as const

// 分页默认值
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
  MAX_LIMIT: 100
} as const

// 验证规则常量
export const VALIDATION_RULES = {
  EMAIL: {
    MIN_LENGTH: 5,
    MAX_LENGTH: 254,
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  USERNAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 30,
    PATTERN: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    MAX_LENGTH: 100,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/
  },
  MEMORY: {
    TITLE_MAX_LENGTH: 100,
    CONTENT_MAX_LENGTH: 2000,
    MAX_TAGS: 10,
    TAG_MAX_LENGTH: 20
  },
  GOAL: {
    TITLE_MAX_LENGTH: 100,
    DESCRIPTION_MAX_LENGTH: 500
  },
  MESSAGE: {
    MAX_LENGTH: 2000
  }
} as const

// 错误代码常量
export const ERROR_CODES = {
  // 认证相关
  UNAUTHORIZED: 'UNAUTHORIZED',
  INVALID_TOKEN: 'INVALID_TOKEN',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  
  // 验证相关
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_INPUT: 'INVALID_INPUT',
  
  // 资源相关
  NOT_FOUND: 'NOT_FOUND',
  ALREADY_EXISTS: 'ALREADY_EXISTS',
  FORBIDDEN: 'FORBIDDEN',
  
  // 服务器相关
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  DATABASE_ERROR: 'DATABASE_ERROR',
  
  // AI服务相关
  AI_SERVICE_ERROR: 'AI_SERVICE_ERROR',
  EMOTION_ANALYSIS_ERROR: 'EMOTION_ANALYSIS_ERROR'
} as const

// Socket事件常量
export const SOCKET_EVENTS = {
  // 客户端发送
  JOIN_ROOM: 'join_room',
  SEND_MESSAGE: 'send_message',
  TYPING_START: 'typing_start',
  TYPING_STOP: 'typing_stop',
  
  // 服务器发送
  MESSAGE_RECEIVED: 'message_received',
  TYPING_INDICATOR: 'typing_indicator',
  PERSONALITY_UPDATE: 'personality_update',
  MEMORY_SUGGESTION: 'memory_suggestion',
  EMOTION_UPDATE: 'emotion_update',
  GOAL_UPDATE: 'goal_update',
  ERROR: 'error'
} as const