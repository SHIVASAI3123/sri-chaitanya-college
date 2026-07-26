import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, delay = 0, className = '', direction = 'up' }) {
  const reduce = useReducedMotion()
  const offsets = { up: { y: 28 }, left: { x: -28 }, right: { x: 28 }, scale: { scale: .96 } }
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, ...offsets[direction] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} viewport={{ once: true, amount: .14 }} transition={{ type: 'spring', stiffness: 80, damping: 18, delay: reduce ? 0 : delay }}>{children}</motion.div>
}
