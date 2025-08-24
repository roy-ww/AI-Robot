import React from 'react'
import { motion } from 'framer-motion'
import type { AvatarAnimationProps, EmotionType } from '@/types'

const emotionColors: Record<EmotionType, string> = {
  joy: '#FFE066',
  calm: '#87CEEB', 
  sad: '#9394D3',
  stress: '#FF6B6B',
  reflect: '#DDA0DD',
  neutral: '#E5E7EB'
}

const sizeMap = {
  small: 60,
  medium: 100,
  large: 140
}

const AvatarAnimation: React.FC<AvatarAnimationProps> = ({ 
  emotion, 
  intensity, 
  isActive,
  size = 'medium' 
}) => {
  const avatarSize = sizeMap[size]
  const baseColor = emotionColors[emotion]
  
  return (
    <div className="avatar-container" style={{ width: avatarSize, height: avatarSize }}>
      {/* 呼吸光环 */}
      {isActive && (
        <motion.div
          className="breathing-circle"
          style={{
            width: avatarSize + 20,
            height: avatarSize + 20,
            backgroundColor: baseColor,
            opacity: 0.3,
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
      
      {/* 主头像 */}
      <motion.div
        className="relative rounded-full flex items-center justify-center text-white font-bold"
        style={{
          width: avatarSize,
          height: avatarSize,
          backgroundColor: baseColor,
          fontSize: avatarSize / 3,
        }}
        animate={isActive ? {
          scale: [1, 1.02, 1],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        AI
      </motion.div>
      
      {/* 情绪粒子效果 */}
      {isActive && intensity > 0.7 && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: baseColor,
                top: '50%',
                left: '50%',
              }}
              animate={{
                x: [0, (i - 1) * 30],
                y: [0, (i - 1) * 30],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default AvatarAnimation