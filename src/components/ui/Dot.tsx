import { cn } from '../../lib/cn'

const dotColors = {
  blue: 'bg-cat-ai',
  pink: 'bg-cat-data',
  green: 'bg-green',
  orange: 'bg-cat-web',
  yellow: 'bg-yellow',
} as const

export type DotColor = keyof typeof dotColors

/** Small decorative circle (8px) or square (12px) used as a label marker. */
export function Dot({
  color,
  shape = 'circle',
  className,
}: {
  color: DotColor
  shape?: 'circle' | 'square'
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex-none',
        shape === 'circle' ? 'h-2 w-2 rounded-full' : 'h-3 w-3 rounded',
        dotColors[color],
        className,
      )}
    />
  )
}
