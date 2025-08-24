import React from 'react'
import { Form, Input, Select, DatePicker, Button, Card } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const { TextArea } = Input
const { Option } = Select

interface GoalFormProps {
  onSubmit: (goal: any) => void
}

const GoalForm: React.FC<GoalFormProps> = ({ onSubmit }) => {
  const [form] = Form.useForm()

  const handleSubmit = (values: any) => {
    onSubmit(values)
    form.resetFields()
  }

  return (
    <Card size="small" title="创建新目标">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          name="title"
          label="目标标题"
          rules={[{ required: true, message: '请输入目标标题' }]}
        >
          <Input placeholder="简短描述你的目标..." />
        </Form.Item>

        <Form.Item
          name="description"
          label="详细描述"
        >
          <TextArea 
            rows={3} 
            placeholder="描述你的目标，越具体越好..."
          />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="type"
            label="目标类型"
            rules={[{ required: true, message: '请选择目标类型' }]}
          >
            <Select placeholder="选择类型">
              <Option value="micro">微目标</Option>
              <Option value="daily">每日目标</Option>
              <Option value="weekly">每周目标</Option>
              <Option value="monthly">每月目标</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="dueDate"
            label="截止日期"
          >
            <DatePicker className="w-full" placeholder="选择截止日期" />
          </Form.Item>
        </div>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            icon={<PlusOutlined />}
            block
          >
            创建目标
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default GoalForm