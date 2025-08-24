import React from 'react'
import { Layout, Menu } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  MessageOutlined, 
  BankOutlined, 
  AimOutlined, 
  SettingOutlined,
  LogoutOutlined 
} from '@ant-design/icons'
import { useAuthStore } from '@/store/authStore'

const { Sider } = Layout

const Navigation: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useAuthStore()

  const menuItems = [
    {
      key: '/app/chat',
      icon: <MessageOutlined />,
      label: '对话',
    },
    {
      key: '/app/memory',
      icon: <BankOutlined />,
      label: '记忆',
    },
    {
      key: '/app/goal',
      icon: <AimOutlined />,
      label: '目标',
    },
    {
      key: '/app/settings',
      icon: <SettingOutlined />,
      label: '设置',
    },
  ]

  const handleMenuClick = (key: string) => {
    if (key === 'logout') {
      logout()
      navigate('/login')
    } else {
      navigate(key)
    }
  }

  return (
    <Sider width={200} theme="light" className="h-screen">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold text-primary-600">AI陪伴</h2>
      </div>
      
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => handleMenuClick(key)}
        className="border-right-0"
      />
      
      <div className="absolute bottom-4 left-4 right-4">
        <Menu
          mode="inline"
          items={[
            {
              key: 'logout',
              icon: <LogoutOutlined />,
              label: '退出登录',
            }
          ]}
          onClick={({ key }) => handleMenuClick(key)}
        />
      </div>
    </Sider>
  )
}

export default Navigation