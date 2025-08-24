import React from 'react'
import { Typography, Tabs, Empty } from 'antd'
import GoalList from '@/components/goal/GoalList'
import GoalForm from '@/components/goal/GoalForm'
import type { Goal } from '@/types'

const { Title } = Typography
const { TabPane } = Tabs

const GoalPage: React.FC = () => {
  // TODO: 从store获取目标数据
  const activeGoals: Goal[] = []
  const completedGoals: Goal[] = []

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <Title level={2}>目标与行动</Title>
        <p className="text-gray-600">
          设定微目标，追踪进度，持续成长
        </p>
      </div>

      <Tabs defaultActiveKey="active" type="card">
        <TabPane tab={`进行中 (${activeGoals.length})`} key="active">
          <div className="space-y-4">
            <GoalForm onSubmit={() => {}} />
            {activeGoals.length > 0 ? (
              <GoalList goals={activeGoals} />
            ) : (
              <Empty 
                description="暂无进行中的目标"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            )}
          </div>
        </TabPane>
        
        <TabPane tab={`已完成 (${completedGoals.length})`} key="completed">
          {completedGoals.length > 0 ? (
            <GoalList goals={completedGoals} showCompleted />
          ) : (
            <Empty 
              description="暂无已完成的目标"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          )}
        </TabPane>
      </Tabs>
    </div>
  )
}

export default GoalPage