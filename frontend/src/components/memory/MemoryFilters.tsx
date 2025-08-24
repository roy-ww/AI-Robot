import React from 'react'
import { Card, Select, DatePicker, Input, Switch, Space } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

const { RangePicker } = DatePicker
const { Option } = Select

const MemoryFilters: React.FC = () => {
  return (
    <Card size="small" title="筛选条件">
      <Space wrap>
        <Input
          placeholder="搜索记忆内容..."
          prefix={<SearchOutlined />}
          style={{ width: 200 }}
        />
        
        <Select
          placeholder="记忆类型"
          style={{ width: 120 }}
          allowClear
        >
          <Option value="personal">个人</Option>
          <Option value="preference">偏好</Option>
          <Option value="goal">目标</Option>
          <Option value="emotion">情绪</Option>
          <Option value="event">事件</Option>
        </Select>
        
        <RangePicker 
          placeholder={['开始日期', '结束日期']}
          style={{ width: 220 }}
        />
        
        <div className="flex items-center gap-2">
          <span className="text-sm">仅显示已确认:</span>
          <Switch size="small" />
        </div>
      </Space>
    </Card>
  )
}

export default MemoryFilters