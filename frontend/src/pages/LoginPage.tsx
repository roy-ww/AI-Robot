import React from 'react'
import { Form, Input, Button, Typography, Card } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'

const { Title } = Typography

const LoginPage: React.FC = () => {
  const onFinish = (values: any) => {
    // TODO: 实现登录逻辑
    console.log('Login attempt:', values)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-8">
          <Title level={2}>AI 陪伴机器人</Title>
          <p className="text-gray-600">欢迎回来，我在这里等你</p>
        </div>
        
        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="请输入邮箱"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入密码"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large"
              className="w-full"
            >
              登录
            </Button>
          </Form.Item>
        </Form>
        
        <div className="text-center">
          <Button type="link">
            还没有账号？立即注册
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage