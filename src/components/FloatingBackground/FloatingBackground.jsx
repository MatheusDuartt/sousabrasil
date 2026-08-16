import { motion } from 'framer-motion'
import './FloatingBackground.css'

/**
 * Ambient decorative layer: soft blurred blobs and floating dots that
 * echo the real Colégio Sousa Brasil facade mural (colorful painted
 * circles). Purely decorative, aria-hidden, sits behind all content.
 */
export default function FloatingBackground() {
  const dots = [
    { size: 120, top: '12%', left: '82%', color: 'var(--orange)', duration: 9 },
    { size: 70, top: '58%', left: '4%', color: 'var(--teal)', duration: 7 },
    { size: 46, top: '35%', left: '70%', color: 'var(--pink)', duration: 6 },
    { size: 34, top: '78%', left: '90%', color: 'var(--green)', duration: 8 },
  ]

  return (
    <div className="floating-bg" aria-hidden="true">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      {dots.map((dot, i) => (
        <motion.span
          key={i}
          className="floating-dot"
          style={{
            width: dot.size,
            height: dot.size,
            top: dot.top,
            left: dot.left,
            background: dot.color,
          }}
          animate={{ y: [0, -18, 0] }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
