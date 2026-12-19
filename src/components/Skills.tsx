import { m } from 'framer-motion'
import { skills } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import { ChipList } from './ui/Chip'

export function Skills() {
  const reveal = useReveal()
  return (
    <m.section
      {...reveal}
      id="skills"
      aria-labelledby="skills-heading"
      className="glass p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-9"
    >
      <h2 id="skills-heading" className="mb-6 mt-0 font-display text-heading">
        Skills
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-3">
        {skills.map((group) => (
          <div key={group.group} className="rounded-tile border border-white/[0.08] bg-glass-inner p-5">
            <h3 className="mb-3 mt-0 text-sm font-semibold text-yellow">{group.group}</h3>
            <ChipList items={group.items} />
          </div>
        ))}
      </div>
    </m.section>
  )
}
