import { useReducedMotion, type HTMLMotionProps } from 'framer-motion'

/** Props for a subtle fade-up on scroll. Empty (no animation) under prefers-reduced-motion. */
export function useReveal(): HTMLMotionProps<'section'> {
  const reduce = useReducedMotion()
  if (reduce) return {}
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }
}
