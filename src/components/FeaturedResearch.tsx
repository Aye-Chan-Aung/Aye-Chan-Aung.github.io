import { m } from 'framer-motion'
import { research } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import { ButtonLink } from './ui/Button'
import { ChipList } from './ui/Chip'
import { Dot } from './ui/Dot'
import { PictureSlot } from './ui/PictureSlot'

export function FeaturedResearch() {
  const reveal = useReveal()
  return (
    <m.section
      {...reveal}
      id="research"
      aria-labelledby="research-heading"
      className="glass p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-9"
    >
      <p className="mb-2.5 mt-0 text-[13px] text-white/[0.68]">Featured research · {research.meta}</p>
      <h2 id="research-heading" className="mb-3 mt-0 max-w-[820px] font-display text-[26px] md:text-title">
        {research.title}
      </h2>
      <p className="mb-7 mt-0 max-w-[720px] text-[17px] text-white/[0.72]">{research.summary}</p>

      <ul className="m-0 mb-7 grid list-none grid-cols-[repeat(auto-fit,minmax(min(170px,100%),1fr))] gap-3 p-0">
        {research.stats.map((s, i) => (
          <li key={s.label} className="rounded-tile border border-white/[0.08] bg-white/[0.06] p-5">
            <p className={`m-0 font-display text-[34px] font-semibold leading-none tracking-[-0.02em] ${i === 0 ? 'text-lime' : ''}`}>
              {s.value}
            </p>
            <p className="mb-0 mt-2.5 text-[13px] text-white/[0.72]">{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-8">
        <div className="min-w-0 flex-[3_1_360px]">
          <ul className="m-0 mb-6 flex list-none flex-col gap-3.5 p-0">
            {research.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <Dot color="yellow" className="mt-[9px]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mb-6">
            <ChipList items={research.tags} label="Technologies" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href={research.caseStudy} size="sm">
              Read the case study
            </ButtonLink>
            <ButtonLink href={research.repo} variant="glass" size="sm">
              View repository
            </ButtonLink>
            {research.paperUrl && (
              <ButtonLink href={research.paperUrl} variant="glass" size="sm">
                Read the paper
              </ButtonLink>
            )}
          </div>
        </div>
        <PictureSlot
          src={research.plotImage}
          alt="LIME and SHAP explanation plot showing which words pushed the model's prediction"
          label="LIME / SHAP explanation plot"
          className="aspect-[4/3] min-w-0 flex-[2_1_280px] rounded-[24px] border border-white/[0.12] bg-white/[0.06] text-white/[0.72]"
        />
      </div>
    </m.section>
  )
}
