import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const DIRECTIONS = {
  up: { y: 32, x: 0 },
  left: { y: 0, x: 48 },
  right: { y: 0, x: -48 },
  none: { y: 0, x: 0 },
}

/**
 * Wraps any children and animates them into view once, the first time
 * they cross the viewport threshold. `direction` controls the entrance
 * axis; `delay` staggers siblings.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  scale = false,
  as = 'div',
  className,
  style,
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })
  const offset = DIRECTIONS[direction] ?? DIRECTIONS.up
  const MotionTag = motion[as] ?? motion.div

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: scale ? 0.92 : 1 }}
      animate={
        inView
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: offset.x, y: offset.y, scale: scale ? 0.92 : 1 }
      }
      transition={{ duration, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </MotionTag>
  )
}
