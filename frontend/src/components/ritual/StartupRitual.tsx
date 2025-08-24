import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Typography, Button } from 'antd'
import AvatarAnimation from '@/components/avatar/AvatarAnimation'
import type { StartupRitualProps } from '@/types'

const { Title, Text } = Typography

const StartupRitual: React.FC<StartupRitualProps> = ({ 
  show, 
  onComplete, 
  personalityStage,
  recentMemory 
}) => {
  const [currentStep, setCurrentStep] = useState(0)
  
  const steps = [
    {
      title: '欢迎回来',
      content: '我一直在这里等着你',
    },
    {
      title: `人格阶段 L${personalityStage.level}`,
      content: personalityStage.description,
    },
    {
      title: '记忆回顾',
      content: recentMemory?.content || '让我们创造新的回忆吧',
    }
  ]

  useEffect(() => {
    if (show && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [show, currentStep, steps.length])

  if (!show) return null

  return (
    <AnimatePresence>
      <motion.div
        className="ritual-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="ritual-content"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <AvatarAnimation 
            emotion="joy" 
            intensity={0.8} 
            isActive={true} 
            size="large"
          />
          
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Title level={3} className="mb-2">
              {steps[currentStep].title}
            </Title>
            <Text className="text-gray-600">
              {steps[currentStep].content}
            </Text>
          </motion.div>

          {currentStep === steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6"
            >
              <Button 
                type="primary" 
                onClick={onComplete}
                size="large"
              >
                开始对话
              </Button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default StartupRitual