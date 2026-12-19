import { cn } from '../../lib/cn'

export type Variant = 'primary' | 'glass'
export type Size = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-btn text-[15px] transition-[background-color,transform,border-color] duration-150 hover:-translate-y-px motion-reduce:hover:translate-y-0'

const variants: Record<Variant, string> = {
  primary: 'bg-white font-semibold text-black hover:bg-[#ece9e4] hover:text-black',
  glass:
    'border border-white/[0.18] bg-glass-strong font-medium text-white hover:bg-white/[0.18] hover:text-white',
}

const sizes: Record<Size, string> = {
  md: 'min-h-[50px] px-7',
  sm: 'min-h-[48px] px-[22px]',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}
