"use client"

import { useEffect, useState } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'

interface AnimatedCounterProps {
  from?: number
  to: number
  duration?: number
  formatter?: (value: number) => string
  className?: string
  delay?: number
}

export function AnimatedCounter({ 
  from = 0, 
  to, 
  duration = 2, 
  formatter,
  className,
  delay = 0
}: AnimatedCounterProps) {
  const [hasStarted, setHasStarted] = useState(false)
  const count = useMotionValue(from)
  const [displayValue, setDisplayValue] = useState(from)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasStarted(true)
      const controls = animate(count, to, {
        duration,
        ease: "easeOut",
        delay: 0,
        onUpdate: (latest) => {
          setDisplayValue(Math.round(latest))
        }
      })
      
      return controls.stop
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [count, to, duration, delay])

  const formattedValue = formatter ? formatter(displayValue) : displayValue.toString()

  return (
    <motion.span 
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay }}
    >
      {formattedValue}
    </motion.span>
  )
}

export default AnimatedCounter 