import React from 'react'
import { Typography, Empty, Spin } from 'antd'
import MemoryCard from '@/components/memory/MemoryCard'
import MemoryFilters from '@/components/memory/MemoryFilters'
import type { Memory } from '@/types'

const { Title } = Typography

const MemoryPage: React.FC = () => {
  // TODO: 从store获取记忆数据
  const memories: Memory[] = []
  const isLoading = false

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <Title level={2}>记忆收件箱</Title>
        <p className="text-gray-600">
          查看和管理我对你的记忆，确保准确性
        </p>
      </div>

      <MemoryFilters />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-8">
            <Spin size="large" />
          </div>
        ) : memories.length > 0 ? (
          memories.map((memory: any) => (
            <MemoryCard 
              key={memory.id} 
              memory={memory}
              onConfirm={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          ))
        ) : (
          <div className="col-span-full">
            <Empty 
              description="暂无记忆数据"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default MemoryPage