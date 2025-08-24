import React from 'react'
import { List, Progress, Tag, Button, Typography } from 'antd'
import { CheckOutlined, PlayCircleOutlined } from '@ant-design/icons'
import type { Goal } from '@/types'

const { Text } = Typography

interface GoalListProps {
  goals: Goal[]
  showCompleted?: boolean
}

const GoalList: React.FC<GoalListProps> = ({ goals, showCompleted = false }) => {
  const getStatusColor = (status: Goal['status']) => {
    switch (status) {
      case 'pending': return 'default'
      case 'in_progress': return 'processing'
      case 'completed': return 'success'
      case 'paused': return 'warning'
      default: return 'default'
    }
  }

  const getStatusText = (status: Goal['status']) => {
    switch (status) {
      case 'pending': return '待开始'
      case 'in_progress': return '进行中'
      case 'completed': return '已完成'
      case 'paused': return '暂停'
      default: return status
    }
  }

  return (
    <List
      dataSource={goals}
      renderItem={(goal) => (
        <List.Item className="goal-item mb-4">
          <div className="w-full">
            <div className="flex justify-between items-start mb-2">
              <Text strong>{goal.title}</Text>
              <Tag color={getStatusColor(goal.status)}>
                {getStatusText(goal.status)}
              </Tag>
            </div>
            
            <Text type="secondary" className="block mb-3">
              {goal.description}
            </Text>
            
            {goal.checkIns.length > 0 && (
              <Progress 
                percent={Math.round((goal.checkIns.length / 7) * 100)} 
                size="small"
                className="mb-3"
              />
            )}
            
            <div className="flex justify-between items-center">
              <Text type="secondary" className="text-xs">
                创建于: {new Date(goal.createdAt).toLocaleDateString()}
              </Text>
              
              {!showCompleted && (
                <div className="space-x-2">
                  <Button 
                    size="small" 
                    icon={<PlayCircleOutlined />}
                  >
                    开始
                  </Button>
                  <Button 
                    size="small" 
                    type="primary" 
                    icon={<CheckOutlined />}
                  >
                    完成
                  </Button>
                </div>
              )}
            </div>
          </div>
        </List.Item>
      )}
    />
  )
}

export default GoalList