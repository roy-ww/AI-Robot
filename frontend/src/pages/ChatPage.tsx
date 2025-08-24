import React from 'react'
import { Layout, Typography } from 'antd'
import ChatInput from '@/components/chat/ChatInput'
import MessageList from '@/components/chat/MessageList'
import AvatarAnimation from '@/components/avatar/AvatarAnimation'

const { Title } = Typography

const ChatPage: React.FC = () => {
  const handleSendMessage = (content: string) => {
    // TODO: 实现发送消息逻辑
    console.log('Sending message:', content)
  }

  return (
    <div className="chat-container h-full max-w-4xl mx-auto">
      <div className="text-center py-6">
        <AvatarAnimation 
          emotion="calm" 
          intensity={0.7} 
          isActive={true} 
          size="large"
        />
        <Title level={3} className="mt-4 text-gray-700">
          你好，我是你的AI陪伴伙伴
        </Title>
        <p className="text-gray-500">
          我会记住我们的对话，陪伴你成长
        </p>
      </div>
      
      <div className="flex-1 flex flex-col">
        <MessageList 
          messages={[]} 
          isTyping={false}
        />
        
        <div className="border-t bg-white p-4">
          <ChatInput 
            onSendMessage={handleSendMessage}
            isLoading={false}
          />
        </div>
      </div>
    </div>
  )
}

export default ChatPage