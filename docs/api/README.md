# AI Robot API 文档

## 概览

AI Robot 后端 API 提供了完整的陪伴机器人功能，包括用户认证、对话管理、记忆管理、目标追踪等。

## 基础信息

- **Base URL**: `http://localhost:3001/api/v1`
- **认证方式**: JWT Bearer Token
- **请求格式**: JSON
- **响应格式**: JSON

## 通用响应格式

### 成功响应
```json
{
  "success": true,
  "data": {}, // 响应数据
  "message": "操作成功", // 可选
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

### 错误响应
```json
{
  "success": false,
  "error": "错误信息",
  "code": "ERROR_CODE", // 错误代码
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

### 分页响应
```json
{
  "success": true,
  "data": [],
  "total": 100,
  "page": 1,
  "limit": 20,
  "hasNext": true,
  "hasPrev": false,
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

## 认证接口 `/auth`

### 用户注册
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

### 用户登录
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### 获取当前用户
```http
GET /auth/me
Authorization: Bearer <token>
```

### 刷新Token
```http
POST /auth/refresh
Authorization: Bearer <refresh_token>
```

### 用户登出
```http
POST /auth/logout
Authorization: Bearer <token>
```

## 对话接口 `/chat`

### 获取对话列表
```http
GET /chat/conversations?page=1&limit=20
Authorization: Bearer <token>
```

### 创建新对话
```http
POST /chat/conversations
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "新对话"  // 可选
}
```

### 获取对话详情
```http
GET /chat/conversations/{id}
Authorization: Bearer <token>
```

### 发送消息
```http
POST /chat/conversations/{id}/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "你好，今天感觉怎么样？"
}
```

### 获取消息列表
```http
GET /chat/conversations/{id}/messages?page=1&limit=50
Authorization: Bearer <token>
```

### 获取情绪分析
```http
GET /chat/emotions?startDate=2023-01-01&endDate=2023-01-31
Authorization: Bearer <token>
```

## 记忆接口 `/memory`

### 获取记忆列表
```http
GET /memory?page=1&limit=20&type=personal&confirmed=true
Authorization: Bearer <token>
```

### 创建记忆
```http
POST /memory
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "喜欢的音乐",
  "content": "用户喜欢听古典音乐",
  "type": "preference",
  "tags": ["音乐", "偏好"],
  "importance": 7
}
```

### 确认记忆
```http
POST /memory/{id}/confirm
Authorization: Bearer <token>
```

### 更新记忆
```http
PUT /memory/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "更新后的内容",
  "tags": ["新标签"]
}
```

### 删除记忆
```http
DELETE /memory/{id}
Authorization: Bearer <token>
```

### 搜索记忆
```http
GET /memory/search?q=音乐&type=preference
Authorization: Bearer <token>
```

## 目标接口 `/goal`

### 获取目标列表
```http
GET /goal?page=1&limit=20&status=in_progress
Authorization: Bearer <token>
```

### 创建目标
```http
POST /goal
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "每天运动30分钟",
  "description": "坚持每天运动，提升身体健康",
  "type": "daily",
  "dueDate": "2023-12-31T23:59:59.000Z"
}
```

### 目标签到
```http
POST /goal/{id}/checkin
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "今天跑步了30分钟，感觉很好",
  "mood": "joy",
  "progress": 80
}
```

### 更新目标状态
```http
PATCH /goal/{id}/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed"
}
```

## 用户接口 `/user`

### 获取用户资料
```http
GET /user/profile
Authorization: Bearer <token>
```

### 更新用户资料
```http
PUT /user/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "new_username",
  "avatar": "https://example.com/avatar.jpg"
}
```

### 获取人格阶段
```http
GET /user/personality
Authorization: Bearer <token>
```

### 获取用户设置
```http
GET /user/settings
Authorization: Bearer <token>
```

### 更新用户设置
```http
PUT /user/settings
Authorization: Bearer <token>
Content-Type: application/json

{
  "enableStartupRitual": true,
  "enablePersonalityUpdate": true,
  "enableMemoryConfirm": false
}
```

## Socket.IO 事件

### 客户端发送事件

#### 加入房间
```javascript
socket.emit('join_room', userId)
```

#### 发送消息
```javascript
socket.emit('send_message', {
  conversationId: 'conv_123',
  content: '你好',
  role: 'user'
})
```

#### 打字指示器
```javascript
socket.emit('typing_start', { conversationId: 'conv_123' })
socket.emit('typing_stop', { conversationId: 'conv_123' })
```

### 服务器发送事件

#### 收到消息
```javascript
socket.on('message_received', (message) => {
  console.log('New message:', message)
})
```

#### 人格升级
```javascript
socket.on('personality_update', (stage) => {
  console.log('Personality upgraded:', stage)
})
```

#### 记忆建议
```javascript
socket.on('memory_suggestion', (memory) => {
  console.log('New memory suggestion:', memory)
})
```

## 错误代码

| 代码 | 描述 |
|------|------|
| `UNAUTHORIZED` | 未授权访问 |
| `INVALID_TOKEN` | 无效的token |
| `TOKEN_EXPIRED` | token已过期 |
| `VALIDATION_ERROR` | 数据验证错误 |
| `NOT_FOUND` | 资源未找到 |
| `ALREADY_EXISTS` | 资源已存在 |
| `INTERNAL_ERROR` | 服务器内部错误 |
| `AI_SERVICE_ERROR` | AI服务错误 |

## 状态码

- `200` - 请求成功
- `201` - 创建成功
- `400` - 请求参数错误
- `401` - 未授权
- `403` - 禁止访问
- `404` - 资源未找到
- `409` - 资源冲突
- `422` - 数据验证失败
- `500` - 服务器内部错误

## 限流

API 实施了限流机制：
- 每IP每15分钟最多100个请求
- 认证用户有更高的限额
- WebSocket连接不受限流影响

## 数据模型

详细的数据模型请参考 [数据库设计文档](../database.md)。