import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'
import { Blocks } from '../components/case/Blocks'
import { Inline } from '../components/case/Inline'
import { ChipList } from '../components/ui/Chip'
import { caseStudies, caseStudyHref, findCaseStudy } from '../data/caseStudies'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/cn'

const label = 'text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55'

function NotFound() {
  return (
    <main id="main" className="glass p-6 md:p-10">
      <h1 className="mb-3 mt-0 font-display text-[34px] font-semibold">Project not found</h1>
      <p className="mb-6 mt-0 text-white/70">That project page doesn't exist (yet).</p>
      <a href="/#projects" className="font-semibold text-yellow hover:underline">
        ← All projects
      </a>
    </main>
  )
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const study = findCaseStudy(slug)
  const sectionIds = study ? study.sections.map((s) => s.id) : []
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    document.title = study ? `${study.title} · ${profile.name}` : `Project not found · ${profile.name}`
  }, [study])

  if (!study) return <NotFound />

  const index = caseStudies.indexOf(study)
  const prev = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <main id="main" className="flex flex-col gap-5">
      {/* Header card */}
      <header id="top" className="glass relative overflow-hidden p-6 md:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,128,70,0.40)_0%,rgba(232,128,70,0)_65%)]"
        />
        <div className="relative">
          <a
            href="/#projects"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            All projects
          </a>
          <p className="mb-4 mt-0 flex w-fit items-center gap-2 rounded-full border border-white/[0.14] bg-glass-strong px-3 py-1.5 text-[13px] font-medium">
            <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-green shadow-[0_0_10px_#4ade80]" />
            {study.eyebrow}
          </p>
          <h1 className="mb-4 mt-0 max-w-[900px] font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">
            {study.title}
          </h1>
          <p className="mb-8 mt-0 max-w-[760px] text-lg leading-[1.55] text-white/[0.78] md:text-xl">
            <Inline text={study.lead} />
          </p>

          <dl className="m-0 mb-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {study.facts.map((fact) => (
              <div key={fact.label} className="min-w-0 break-words rounded-tile border border-white/[0.08] bg-white/[0.05] p-4">
                <dt className={label}>{fact.label}</dt>
                <dd className="m-0 mt-1.5 text-[15px] font-semibold leading-[1.4]">
                  {fact.links
                    ? fact.links.map((l, i) => (
                        <span key={l.href}>
                          {i > 0 && ' · '}
                          <a href={l.href} className="inline-flex items-center gap-1 text-yellow underline-offset-4 hover:underline">
                            {l.label}
                            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                          </a>
                        </span>
                      ))
                    : fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="m-0 mb-6 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
            {study.metrics.map((m, i) => (
              <li key={m.label} className="min-w-0 rounded-tile border border-white/[0.08] bg-white/[0.05] p-4 md:p-5">
                <p className={cn('m-0 break-words font-display text-[24px] font-semibold leading-none tracking-[-0.02em] md:text-[32px]', i === 0 && 'text-lime')}>
                  {m.value}
                  {m.unit && <span className="ml-0.5 text-base font-medium text-white/60">{m.unit}</span>}
                </p>
                <p className="mb-0 mt-2.5 text-[13px] leading-[1.4] text-white/[0.68]">{m.label}</p>
              </li>
            ))}
          </ul>

          <ChipList items={study.stack} label="Technologies" />
        </div>
      </header>

      {/* Body: table of contents + sections */}
      <div className="flex items-start gap-5">
        <nav aria-label="On this page" className="glass sticky top-5 hidden w-[220px] flex-none rounded-[24px] p-5 lg:block">
          <p className={cn(label, 'mb-3 mt-0')}>On this page</p>
          <ul className="m-0 flex list-none flex-col gap-0.5 border-l border-white/[0.12] p-0">
            {study.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'location' : undefined}
                  className={cn(
                    '-ml-px block border-l-2 py-1.5 pl-3 text-sm transition-colors duration-150',
                    active === s.id
                      ? 'border-yellow font-medium text-white'
                      : 'border-transparent text-white/[0.65] hover:text-white',
                  )}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="glass min-w-0 flex-1 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-10">
          {study.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-h`}
              className={cn(i > 0 && 'mt-10 border-t border-white/[0.1] pt-10')}
            >
              <h2 id={`${s.id}-h`} className="mb-5 mt-0 font-display text-heading">
                {s.title}
              </h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </article>
      </div>

      {/* Previous / next */}
      <nav aria-label="More projects" className="grid gap-5 sm:grid-cols-2">
        <a
          href={caseStudyHref(prev.slug)}
          className="glass group flex flex-col gap-1 p-6 transition-colors duration-150 hover:bg-white/[0.1] hover:text-white"
        >
          <span className="inline-flex items-center gap-1.5 text-[13px] text-white/60">
            <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" /> Previous project
          </span>
          <span className="font-display text-lg font-semibold leading-[1.3]">{prev.title}</span>
        </a>
        <a
          href={caseStudyHref(next.slug)}
          className="glass group flex flex-col items-end gap-1 p-6 text-right transition-colors duration-150 hover:bg-white/[0.1] hover:text-white"
        >
          <span className="inline-flex items-center gap-1.5 text-[13px] text-white/60">
            Next project <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-semibold leading-[1.3]">{next.title}</span>
        </a>
      </nav>
    </main>
  )
}
