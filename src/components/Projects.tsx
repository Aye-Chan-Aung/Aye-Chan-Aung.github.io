import { m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { useState } from 'react'
import { caseStudyHref, findCaseStudy } from '../data/caseStudies'
import { projectFilters, projects, type Project, type ProjectCategory } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/cn'
import { categoryStyles } from '../lib/categories'
import { GitHubIcon } from './icons'
import { Dot } from './ui/Dot'

type FilterId = 'all' | ProjectCategory

const linkButton =
  'inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/[0.16] bg-glass-strong px-3.5 font-semibold text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-white/[0.18] hover:text-white motion-reduce:hover:translate-y-0'

const readMoreButton =
  'inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-white px-3.5 font-semibold text-black transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-[#ece9e4] hover:text-black motion-reduce:hover:translate-y-0'

function ProjectRow({ project }: { project: Project }) {
  const { Icon, tile } = categoryStyles[project.icon]
  const hasCaseStudy = Boolean(findCaseStudy(project.slug))
  return (
    <article className="flex flex-wrap items-center gap-x-4 gap-y-3.5 rounded-tile border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 transition-colors duration-200 hover:bg-white/[0.06]">
      <div className="flex min-w-0 flex-[3_1_300px] items-center gap-3.5">
        <span className={cn('grid h-14 w-14 flex-none place-items-center rounded-2xl', tile)}>
          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="m-0 text-base font-semibold leading-[1.35]">
            {hasCaseStudy ? (
              <a href={caseStudyHref(project.slug)} className="underline-offset-4 hover:text-yellow hover:underline">
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="mb-0 mt-0.5 text-[13px] text-white/[0.68]">
            {project.role} · {project.categoryLabel}
          </p>
          <p className="mb-0 mt-1 text-xs text-white/60">
            <span className="sr-only">Technologies: </span>
            {project.tags.join(' · ')}
          </p>
        </div>
      </div>

      <div className="min-w-0 flex-[2_1_220px]">
        <p className="m-0 flex items-center gap-2 text-[15px] font-semibold">
          <Dot color="yellow" />
          {project.metric}
        </p>
        <p className="mb-0 ml-4 mt-0.5 text-xs leading-[1.45] text-white/[0.68]">{project.metricLabel}</p>
      </div>

      <p className="m-0 flex flex-[0_0_110px] items-center gap-2 text-sm">
        <Dot color="green" />
        <span className="sr-only">Date: </span>
        {project.date}
      </p>

      <div className="flex flex-[0_0_190px] flex-wrap items-center gap-2 text-[13px]">
        {hasCaseStudy && (
          <a href={caseStudyHref(project.slug)} className={readMoreButton}>
            Read more
            <span className="sr-only">: {project.title}</span>
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
        {project.repo && (
          <a href={project.repo} className={cn(linkButton, 'w-10 justify-center px-0')} aria-label={`${project.title} on GitHub`} title="GitHub">
            <GitHubIcon size={18} className="h-[18px] w-[18px] flex-none" />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} className={linkButton}>
            Demo
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
        {!project.repo && !project.demo && (
          <span className="inline-flex items-center gap-1.5 text-white/[0.68]">
            <Lock size={14} strokeWidth={2} aria-hidden="true" />
            Private repo
          </span>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const reveal = useReveal()
  const [filter, setFilter] = useState<FilterId>('all')
  const visible = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
  const filterLabel = projectFilters.find((f) => f.id === filter)?.label ?? 'All'

  return (
    <m.section
      {...reveal}
      id="projects"
      aria-labelledby="projects-heading"
      className="glass px-3 pb-3 pt-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:px-5 md:pb-5 md:pt-8"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 px-3 pb-5 md:px-4">
        <h2 id="projects-heading" className="m-0 font-display text-heading">
          Selected projects
        </h2>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="grid w-full grid-cols-2 gap-1.5 rounded-[18px] border border-white/10 bg-white/[0.06] p-[5px] sm:flex sm:w-auto sm:flex-wrap md:ml-auto"
        >
          {projectFilters.map((f) => {
            const on = f.id === filter
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'min-h-10 rounded-[13px] px-4 text-sm font-medium leading-none transition-colors duration-150',
                  on ? 'bg-white text-black' : 'bg-transparent text-white/[0.78] hover:bg-white/[0.08] hover:text-white',
                )}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden gap-4 border-b border-white/[0.12] px-4 pb-3 text-[13px] text-white/[0.68] md:flex"
      >
        <span className="flex-[3_1_300px]">Project</span>
        <span className="flex-[2_1_220px]">Key result</span>
        <span className="flex-[0_0_110px]">Date</span>
        <span className="flex-[0_0_190px]">Links</span>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        {filter === 'all' ? '' : ` in ${filterLabel}`}
      </p>

      <div className="flex flex-col gap-2 pt-3">
        {visible.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </div>
    </m.section>
  )
}
