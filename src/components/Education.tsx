import { m } from 'framer-motion'
import { education } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import { ChipList } from './ui/Chip'
import { Dot } from './ui/Dot'

/** Highlights a trailing "GPA x.xx / 4.00" in lime, if the place line has one. */
function Place({ text }: { text: string }) {
  const match = text.match(/^(.*GPA )(.+)$/)
  if (!match) return <>{text}</>
  return (
    <>
      {match[1]}
      <strong className="font-semibold text-lime">{match[2]}</strong>
    </>
  )
}

export function Education() {
  const reveal = useReveal()
  return (
    <m.section
      {...reveal}
      id="education"
      aria-labelledby="education-heading"
      className="glass p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-9"
    >
      <h2 id="education-heading" className="mb-6 mt-0 font-display text-heading">
        Education
      </h2>
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {education.map((item, i) => (
          <li
            key={item.title}
            className="flex flex-wrap gap-x-6 gap-y-3 rounded-tile border border-white/[0.08] bg-glass-inner p-[22px]"
          >
            <p className="m-0 flex flex-[0_0_170px] items-start gap-2 text-sm text-white/[0.72]">
              <Dot color={i === 0 ? 'green' : 'yellow'} className="mt-2" />
              {item.date}
            </p>
            <div className="min-w-0 flex-[1_1_360px]">
              <h3 className="mb-1 mt-0 font-display text-[19px] font-semibold leading-[1.35]">{item.title}</h3>
              <p className={`mt-0 text-white/[0.78] ${item.courses.length ? 'mb-3' : 'mb-0'}`}>
                <Place text={item.place} />
              </p>
              {item.courses.length > 0 && <ChipList items={item.courses} label="Relevant courses" />}
            </div>
          </li>
        ))}
      </ol>
    </m.section>
  )
}
