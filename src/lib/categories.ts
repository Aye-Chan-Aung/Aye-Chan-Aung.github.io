import { ChartColumn, Code, Cpu, type LucideIcon } from 'lucide-react'

/** Category icon + tile colours (DESIGN_SPEC §2: blue = AI/ML, pink = Data, orange = Web & Mobile). */
export const categoryStyles: Record<'ai' | 'data' | 'web', { Icon: LucideIcon; tile: string }> = {
  ai: { Icon: Cpu, tile: 'bg-cat-ai-tile text-cat-ai-icon' },
  data: { Icon: ChartColumn, tile: 'bg-cat-data-tile text-cat-data-icon' },
  web: { Icon: Code, tile: 'bg-cat-web-tile text-cat-web-icon' },
}
