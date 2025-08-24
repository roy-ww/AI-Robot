import React from 'react'
import { Avatar, Typography } from 'antd'
import { UserOutlined, RobotOutlined } from '@ant-design/icons'
import type { MessageListProps } from '@/types'

const { Text } = Typography

const MessageList: React.FC<MessageListProps> = ({ messages, isTyping = false }) => {
  return (
    <div className="message-list">
      {messages.map((message) => (
        <div 
          key={message.id}
          className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
        >
          <Avatar 
            icon={message.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
            className={message.role === 'user' ? 'bg-primary-500' : 'bg-gray-500'}
          />
          <div 
            className={`message-bubble ${
              message.role === 'user' ? 'message-user' : 'message-ai'
            }`}
          >
            <Text>{message.content}</Text>
            {message.emotion && (
              <div className="mt-2 text-xs opacity-60">
                情绪: {message.emotion.primary}
              </div>
            )}
          </div>
        </div>
      ))}
      
      {isTyping && (
        <div className="flex gap-3">
          <Avatar icon={<RobotOutlined />} className="bg-gray-500" />
          <div className="message-bubble message-ai">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MessageList