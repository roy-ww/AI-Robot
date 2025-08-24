import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from 'antd'
import HomePage from '@/pages/HomePage'
import ChatPage from '@/pages/ChatPage'
import MemoryPage from '@/pages/MemoryPage'
import GoalPage from '@/pages/GoalPage'
import SettingsPage from '@/pages/SettingsPage'
import LoginPage from '@/pages/LoginPage'
import Navigation from '@/components/common/Navigation'

const { Content } = Layout

function App() {
  return (
    <Router>
      <Layout className="min-h-screen">
        <Routes>
          {/* 公开路由 - 首页 */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* 受保护的路由 */}
          <Route path="/app/*" element={
            <Layout>
              <Navigation />
              <Content className="p-4">
                <Routes>
                  <Route path="/" element={<ChatPage />} />
                  <Route path="/chat" element={<ChatPage />} />
                  <Route path="/memory" element={<MemoryPage />} />
                  <Route path="/goal" element={<GoalPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Routes>
              </Content>
            </Layout>
          } />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App