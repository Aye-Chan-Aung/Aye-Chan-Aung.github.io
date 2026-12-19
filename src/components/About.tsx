import { m } from 'framer-motion'
import { about } from '../data/profile'
import { useReveal } from '../hooks/useReveal'

export function About() {
  const reveal = useReveal()
  return (
    <m.section
      {...reveal}
      id="about"
      aria-labelledby="about-heading"
      className="glass flex flex-wrap gap-8 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-9"
    >
      <div className="min-w-0 flex-[3_1_420px]">
        <h2 id="about-heading" className="mb-4 mt-0 font-display text-heading">
          About me
        </h2>
        <p className="mb-3.5 mt-0 text-[19px] leading-[1.55]">{about.lead}</p>
        <p className="m-0 text-base text-white/[0.72]">{about.body}</p>
      </div>
      <dl className="m-0 grid min-w-0 flex-[2_1_340px] grid-cols-1 content-start gap-3 min-[420px]:grid-cols-2">
        {about.facts.map((fact) => (
          <div key={fact.label} className="rounded-[20px] border border-white/[0.08] bg-white/[0.06] p-4">
            <dt className="text-xs text-white/[0.68]">{fact.label}</dt>
            {fact.label === 'GPA' ? (
              <dd className="mb-0 ml-0 mt-1 font-display text-[22px] font-semibold leading-[1.2] text-lime">{fact.value}</dd>
            ) : (
              <dd className="mb-0 ml-0 mt-1 text-[15px] font-semibold">{fact.value}</dd>
            )}
          </div>
        ))}
      </dl>
    </m.section>
  )
}
