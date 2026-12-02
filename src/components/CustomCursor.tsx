import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    setIsTouch(isTouchDevice)
    if (isTouchDevice) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', moveCursor)
    document.body.addEventListener('mouseenter', handleMouseEnter)
    document.body.addEventListener('mouseleave', handleMouseLeave)

    const handleCardEnter = () => setIsHovering(true)
    const handleCardLeave = () => setIsHovering(false)

    const cards = document.querySelectorAll('[data-cursor="view"]')
    cards.forEach((card) => {
      card.addEventListener('mouseenter', handleCardEnter)
      card.addEventListener('mouseleave', handleCardLeave)
    })

    document.body.classList.add('custom-cursor-active')

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      cards.forEach((card) => {
        card.removeEventListener('mouseenter', handleCardEnter)
        card.removeEventListener('mouseleave', handleCardLeave)
      })
      document.body.classList.remove('custom-cursor-active')
    }
  }, [cursorX, cursorY])

  useEffect(() => {
    if (isTouch) return

    const observer = new MutationObserver(() => {
      const cards = document.querySelectorAll('[data-cursor="view"]')
      const handleCardEnter = () => setIsHovering(true)
      const handleCardLeave = () => setIsHovering(false)

      cards.forEach((card) => {
        card.removeEventListener('mouseenter', handleCardEnter)
        card.removeEventListener('mouseleave', handleCardLeave)
        card.addEventListener('mouseenter', handleCardEnter)
        card.addEventListener('mouseleave', handleCardLeave)
      })
    })

    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [isTouch])

  if (isTouch) return null

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full bg-primary mix-blend-difference"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isHovering ? 64 : 10,
        height: isHovering ? 64 : 10,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
    >
      {isHovering && (
        <span className="text-[11px] font-medium tracking-[0.15em] text-primary-foreground uppercase">
          View
        </span>
      )}
    </motion.div>
  )
}
