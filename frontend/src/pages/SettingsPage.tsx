import React from 'react'
import { Typography, Card, Switch, Button, Divider } from 'antd'

const { Title } = Typography

const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Title level={2}>设置</Title>
      
      <Card title="个性化设置">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>启动仪式动画</span>
            <Switch defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <span>人格升级提醒</span>
            <Switch defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <span>记忆确认提醒</span>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      <Card title="隐私设置">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>对话数据加密</span>
            <Switch defaultChecked disabled />
          </div>
          <div className="flex justify-between items-center">
            <span>允许数据分析</span>
            <Switch />
          </div>
        </div>
      </Card>

      <Card title="账户操作">
        <div className="space-y-4">
          <Button>导出我的数据</Button>
          <Divider />
          <Button danger>删除账户</Button>
        </div>
      </Card>
    </div>
  )
}

export default SettingsPage