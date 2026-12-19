import { ChevronRight, Download } from 'lucide-react'
import { about, featuredResult, focusAreas, heroStats, profile } from '../data/profile'
import { categoryStyles } from '../lib/categories'
import { ButtonLink } from './ui/Button'
import { Dot } from './ui/Dot'
import { PictureSlot } from './ui/PictureSlot'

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
      <div className="glass relative flex min-w-0 flex-[2_1_600px] flex-col overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,128,70,0.45)_0%,rgba(232,128,70,0)_65%)]"
        />
        <div className="relative flex flex-1 flex-wrap items-center gap-6 px-6 pt-7 md:px-10 md:pt-10">
          <div className="min-w-0 flex-[1_1_340px]">
            <p className="mb-[18px] mt-0 inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-glass-strong px-3 py-1.5 text-[13px] font-medium">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green shadow-[0_0_10px_#4ade80]" />
              {profile.status}
            </p>
            <h1 className="mb-4 mt-0 font-display text-hero-sm md:text-hero">{profile.name}</h1>
            <p className="mb-2 mt-0 text-xl leading-[1.45]">{profile.tagline}</p>
            <p className="mb-7 mt-0 text-[15px] text-white/[0.68]">{profile.headline}</p>
            <div className="flex flex-wrap gap-2.5">
              <ButtonLink href="#projects">View Projects</ButtonLink>
              <ButtonLink href={profile.cvUrl} download variant="glass" className="!px-6">
                <Download size={18} strokeWidth={1.75} aria-hidden="true" />
                Download CV
              </ButtonLink>
            </div>
          </div>
          <PictureSlot
            src={about.photo}
            alt={`Portrait of ${profile.name}`}
            label="Your portrait"
            eager
            className="aspect-[4/5] min-w-[220px] flex-[0_1_280px] self-end max-md:mx-auto max-md:max-w-[260px] rounded-t-[28px] border border-b-0 border-white/[0.14] bg-[linear-gradient(180deg,rgba(232,128,70,0.30)_0%,rgba(255,255,255,0.06)_100%)]"
          />
        </div>

        {/* Stat strip */}
        <div className="glass relative mx-3 mb-3 flex flex-wrap items-center gap-x-4 gap-y-4 rounded-strip md:mx-5 md:mb-5 md:gap-x-8 border-white/[0.16] bg-glass-strong px-[22px] py-[18px] shadow-none">
          {heroStats.map((s) => (
            <div key={s.label} className="flex-[1_1_40%] md:flex-[1_1_110px]">
              <p className="m-0 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-stat">{s.value}</p>
              <p className="m-0 mt-1.5 flex items-center gap-1.5 text-xs text-white/[0.72]">
                <Dot color={s.dot} shape="square" />
                {s.label}
              </p>
            </div>
          ))}
          <a
            href="#projects"
            aria-label="Go to projects"
            className="hidden h-11 w-11 flex-none place-items-center rounded-full bg-white text-black md:grid transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-[#ece9e4] hover:text-black motion-reduce:hover:translate-y-0"
          >
            <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right column */}
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
        <div className="glass flex flex-auto flex-col gap-2.5 p-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
          <div className="flex items-center justify-between gap-2">
            <p className="m-0 text-[15px] font-medium">Featured research</p>
            <span className="rounded-full bg-[#0b0a0a] px-2.5 py-1 text-xs font-semibold">{featuredResult.badge}</span>
          </div>
          <svg width="100%" height="56" viewBox="0 0 300 56" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path
              d="M0 40 C 30 10, 55 10, 80 30 S 130 52, 160 30 S 210 4, 240 22 S 285 44, 300 18"
              stroke="#e9e56b"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 46 C 40 30, 70 50, 110 38 S 180 14, 220 34 S 270 50, 300 36"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <p className="m-0 font-display text-highlight text-lime">{featuredResult.value}</p>
          <p className="m-0 text-sm text-white/[0.72]">{featuredResult.caption}</p>
          <a href="#research" className="mt-auto pt-1.5 text-sm font-semibold text-yellow hover:underline">
            See the research ↗
          </a>
        </div>

        <div className="glass flex flex-col gap-2.5 p-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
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
      </div>
    </section>
  )
}
