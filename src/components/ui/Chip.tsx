import type { ReactNode } from 'react'

/** Pill label. Render inside a <ul> as an <li>. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-white/[0.12] bg-white/[0.08] px-3 py-1.5 text-[13px] leading-[1.3]">
      {children}
    </li>
  )
}

export function ChipList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </ul>
  )
}
