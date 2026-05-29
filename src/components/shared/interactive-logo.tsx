'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef, useEffect } from 'react'

const PARTICLES = [
  { left: '30%', top: '52%', duration: 2.4 },
  { left: '44%', top: '28%', duration: 3.1 },
  { left: '66%', top: '43%', duration: 2.8 },
  { left: '54%', top: '68%', duration: 3.6 },
  { left: '72%', top: '58%', duration: 2.2 },
  { left: '28%', top: '72%', duration: 3.3 },
]

interface InteractiveLogoProps {
  className?: string
  size?: number
}

export function InteractiveLogo({ className = '', size = 120 }: InteractiveLogoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Mouse position relative to center
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Spring animation for smooth following
  const springConfig = { stiffness: 150, damping: 15 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)
  
  // Transform mouse position to rotation and movement
  const rotateX = useTransform(y, [-50, 50], [15, -15])
  const rotateY = useTransform(x, [-50, 50], [-15, 15])
  
  // Glow position
  const glowX = useTransform(x, [-50, 50], ['30%', '70%'])
  const glowY = useTransform(y, [-50, 50], ['30%', '70%'])
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      // Calculate distance from center, capped at 50px
      const deltaX = Math.max(-50, Math.min(50, e.clientX - centerX))
      const deltaY = Math.max(-50, Math.min(50, e.clientY - centerY))
      
      mouseX.set(deltaX)
      mouseY.set(deltaY)
    }
    
    const handleMouseLeave = () => {
      mouseX.set(0)
      mouseY.set(0)
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    containerRef.current?.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [mouseX, mouseY])
  
  return (
    <div 
      ref={containerRef}
      className={`relative ${className}`}
      style={{ width: size, height: size, perspective: 500 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative h-full w-full"
      >
        {/* Animated glow effect */}
        <motion.div
          style={{ 
            left: glowX, 
            top: glowY,
          }}
          className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-teal/40 blur-xl"
        />
        
        {/* Main logo container */}
        <div className="relative flex h-full w-full items-center justify-center">
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-brand-teal/30"
          />
          
          {/* Middle ring with gradient */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent, rgba(0, 245, 212, 0.3), transparent, rgba(123, 44, 191, 0.3), transparent)',
            }}
          />
          
          {/* Inner circle background */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 shadow-lg" />
          
          {/* CP Monogram */}
          <div className="relative z-10 flex items-center justify-center">
            <svg
              viewBox="0 0 60 60"
              className="h-16 w-16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Gradient definitions */}
              <defs>
                <linearGradient id="cpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00F5D4" />
                  <stop offset="100%" stopColor="#7B2CBF" />
                </linearGradient>
                <linearGradient id="cpGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7B2CBF" />
                  <stop offset="100%" stopColor="#00F5D4" />
                </linearGradient>
              </defs>
              
              {/* C letter */}
              <motion.path
                d="M18 15C12 15 8 21 8 30C8 39 12 45 18 45C22 45 25 42 26 38"
                stroke="url(#cpGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
              
              {/* P letter */}
              <motion.path
                d="M32 45V15M32 15H40C46 15 50 19 50 25C50 31 46 35 40 35H32"
                stroke="url(#cpGradient2)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              />
            </svg>
          </div>
          
          {/* Floating particles */}
          {PARTICLES.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-brand-teal"
              style={{
                left: particle.left,
                top: particle.top,
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
