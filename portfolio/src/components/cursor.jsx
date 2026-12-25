import { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'framer-motion'

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [big, setBig] = useState(false)

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX - 12)
      y.set(e.clientY - 12)
      setBig(!!e.target.closest('a, button'))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-6 w-6 rounded-full border border-sky-400 bg-sky-400/30 md:block"
      style={{ x, y }}
      animate={{ scale: big ? 2.2 : 1 }}
    />
  )
}