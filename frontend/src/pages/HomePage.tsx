import React from 'react'
import { Button, Typography, Card, Row, Col, Space, Divider } from 'antd'
import { 
  RobotOutlined, 
  BankOutlined, 
  HeartOutlined, 
  AimOutlined,
  MessageOutlined,
  RocketOutlined 
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Paragraph, Text } = Typography

const HomePage: React.FC = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: <MessageOutlined className="text-4xl text-blue-500" />,
      title: '智能对话',
      description: '基于大语言模型的自然语言交互，提供温暖贴心的陪伴体验'
    },
    {
      icon: <BankOutlined className="text-4xl text-purple-500" />,
      title: '结构化记忆',
      description: '可视化记忆管理和检索，让AI真正了解和记住你'
    },
    {
      icon: <HeartOutlined className="text-4xl text-red-500" />,
      title: '人格成长',
      description: 'L1-L4阶段式人格进化系统，关系越深，理解越深'
    },
    {
      icon: <AimOutlined className="text-4xl text-green-500" />,
      title: '目标追踪',
      description: '微行动建议和回访机制，陪伴你实现每一个小目标'
    }
  ]

  const techStack = [
    { name: '前端', tech: 'React 18 + TypeScript + Vite' },
    { name: '后端', tech: 'Node.js + Express + TypeScript' },
    { name: '数据库', tech: 'PostgreSQL + Redis + Prisma' },
    { name: 'AI服务', tech: 'OpenAI GPT-4 + 情绪分析' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 头部导航 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <RobotOutlined className="text-2xl text-blue-600" />
              <Text strong className="text-xl">AI 陪伴机器人</Text>
            </div>
            <Space>
              <Button onClick={() => navigate('/login')}>登录</Button>
              <Button type="primary" onClick={() => navigate('/app')}>
                开始体验
              </Button>
            </Space>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <RobotOutlined className="text-8xl text-blue-500 mb-4" />
          </div>
          <Title level={1} className="mb-4">
            AI 陪伴机器人
          </Title>
          <Title level={3} type="secondary" className="mb-6 font-normal">
            具有"可进化人格 + 结构化记忆 + 行动回访"的智能陪伴AI
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            在持续情绪支持与个人微成长场景中，提供深度关系与成长闭环，
            成为你随时可倾诉并推动微进步的数字伙伴。
          </Paragraph>
          <Space size="large">
            <Button 
              type="primary" 
              size="large" 
              icon={<RocketOutlined />}
              onClick={() => navigate('/app')}
            >
              立即开始
            </Button>
            <Button size="large">了解更多</Button>
          </Space>
        </div>

        {/* 核心功能 */}
        <div className="mb-16">
          <Title level={2} className="text-center mb-12">
            核心功能特性
          </Title>
          <Row gutter={[24, 24]}>
            {features.map((feature, index) => (
              <Col xs={24} sm={12} lg={6} key={index}>
                <Card 
                  className="text-center h-full hover:shadow-lg transition-shadow"
                  bodyStyle={{ padding: '2rem 1rem' }}
                >
                  <div className="mb-4">{feature.icon}</div>
                  <Title level={4} className="mb-3">
                    {feature.title}
                  </Title>
                  <Paragraph type="secondary">
                    {feature.description}
                  </Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* 技术架构 */}
        <div className="mb-16">
          <Title level={2} className="text-center mb-12">
            技术架构
          </Title>
          <Row gutter={[24, 24]}>
            {techStack.map((item, index) => (
              <Col xs={24} sm={12} lg={6} key={index}>
                <Card size="small" className="text-center">
                  <Title level={5} className="mb-2">
                    {item.name}
                  </Title>
                  <Text type="secondary" className="text-sm">
                    {item.tech}
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* 项目状态 */}
        <div className="mb-16">
          <Card className="bg-blue-50 border-blue-200">
            <div className="text-center">
              <Title level={3} className="mb-4">
                🚀 项目状态
              </Title>
              <Row gutter={[24, 24]} className="mb-6">
                <Col xs={24} sm={8}>
                  <div>
                    <Text strong className="text-2xl text-blue-600">✅</Text>
                    <div className="mt-2">
                      <Text strong>框架搭建完成</Text>
                      <div className="text-gray-500 text-sm">前后端基础架构</div>
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div>
                    <Text strong className="text-2xl text-orange-600">🔧</Text>
                    <div className="mt-2">
                      <Text strong>功能开发中</Text>
                      <div className="text-gray-500 text-sm">AI对话与记忆系统</div>
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div>
                    <Text strong className="text-2xl text-green-600">🎯</Text>
                    <div className="mt-2">
                      <Text strong>MVP 版本</Text>
                      <div className="text-gray-500 text-sm">基础功能演示</div>
                    </div>
                  </div>
                </Col>
              </Row>
              <Paragraph type="secondary">
                这是一个演示版本，主要展示项目架构和基础功能。
                完整的AI对话、记忆管理和人格系统正在开发中。
              </Paragraph>
            </div>
          </Card>
        </div>

        {/* 开始使用 */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none">
            <Title level={2} className="text-white mb-4">
              开始你的AI陪伴之旅
            </Title>
            <Paragraph className="text-blue-100 text-lg mb-6">
              体验智能对话、记忆管理和个性化陪伴功能
            </Paragraph>
            <Button 
              type="primary" 
              size="large"
              className="bg-white text-blue-600 border-white hover:bg-gray-100"
              onClick={() => navigate('/app')}
            >
              立即体验
            </Button>
          </Card>
        </div>

      </div>

      {/* 页脚 */}
      <div className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Text className="text-gray-300">
            © 2024 AI 陪伴机器人项目 | 基于现代Web技术构建
          </Text>
        </div>
      </div>
    </div>
  )
}

export default HomePage