import { Download } from 'lucide-react'
import { focusAreas, profile } from '../data/profile'
import { categoryStyles } from '../lib/categories'
import { ButtonLink } from './ui/Button'

// Focus-area tiles take their colour by position (DESIGN_SPEC §4: blue, pink, orange).
const focusTileColours = [
  'bg-cat-ai-tile text-cat-ai-icon',
  'bg-cat-data-tile text-cat-data-icon',
  'bg-cat-web-tile text-cat-web-icon',
]

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="flex flex-wrap gap-5">
      {/* Left: intro card */}
      <div className="glass relative min-w-0 flex-[2_1_600px] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,128,70,0.45)_0%,rgba(232,128,70,0)_65%)]"
        />
        <div className="relative p-6 pt-7 md:p-10">
          <p className="mb-[18px] mt-0 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-glass-strong px-3 py-1.5 text-[13px] font-medium">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green shadow-[0_0_10px_#4ade80]" />
            {profile.status}
          </p>
          <h1 className="mb-4 mt-0 font-display text-hero-sm md:text-hero">{profile.name}</h1>
          <p className="mb-2 mt-0 max-w-[640px] text-xl leading-[1.45]">{profile.tagline}</p>
          <p className="mb-7 mt-0 text-[15px] text-white/[0.68]">{profile.headline}</p>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href={profile.cvUrl} download variant="glass" className="!px-6">
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              Download CV
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Right: focus areas */}
      <div className="glass flex min-w-0 flex-[1_1_320px] flex-col justify-center gap-2.5 p-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
        <h2 className="mb-1 mt-0 text-[15px] font-medium">Focus areas</h2>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {focusAreas.map((area, i) => {
            const { Icon } = categoryStyles[area.icon]
            return (
              <li key={area.title} className="flex items-center gap-3 rounded-[18px] bg-white/[0.06] p-2.5">
                <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl ${focusTileColours[i % 3]}`}>
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-semibold">{area.title}</div>
                  <div className="text-xs text-white/[0.68]">{area.detail}</div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
