import React from 'react'
import { Card, Tag, Button, Typography, Space } from 'antd'
import { CheckOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import type { MemoryCardProps } from '@/types'

const { Text, Paragraph } = Typography

const MemoryCard: React.FC<MemoryCardProps> = ({ 
  memory, 
  onConfirm, 
  onEdit, 
  onDelete 
}) => {
  const typeColors = {
    personal: 'blue',
    preference: 'green', 
    goal: 'orange',
    emotion: 'purple',
    event: 'cyan'
  }

  return (
    <Card
      className="memory-card"
      size="small"
      title={
        <div className="flex justify-between items-start">
          <Text strong className="text-sm">
            {memory.title}
          </Text>
          <Tag color={typeColors[memory.type]}>
            {memory.type}
          </Tag>
        </div>
      }
      extra={
        !memory.confirmed && (
          <Tag color="orange">
            待确认
          </Tag>
        )
      }
    >
      <Paragraph className="text-sm text-gray-600 mb-3">
        {memory.content}
      </Paragraph>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {memory.tags.map(tag => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      
      <Space size="small" className="w-full justify-end">
        {!memory.confirmed && onConfirm && (
          <Button 
            size="small" 
            type="primary" 
            icon={<CheckOutlined />}
            onClick={() => onConfirm(memory.id)}
          >
            确认
          </Button>
        )}
        {onEdit && (
          <Button 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => onEdit(memory.id, memory.content)}
          >
            编辑
          </Button>
        )}
        {onDelete && (
          <Button 
            size="small" 
            danger 
            icon={<DeleteOutlined />}
            onClick={() => onDelete(memory.id)}
          />
        )}
      </Space>
    </Card>
  )
}

export default MemoryCard