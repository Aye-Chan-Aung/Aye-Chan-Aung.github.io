import { footer } from '../data/profile'

export function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-3 px-3 pb-3 pt-2 text-[13px] text-white/[0.68]">
      <span>{footer}</span>
      <a href="#top" className="text-white/80 underline-offset-4 hover:text-yellow hover:underline">
        Back to top ↑
      </a>
    </footer>
  )
}
