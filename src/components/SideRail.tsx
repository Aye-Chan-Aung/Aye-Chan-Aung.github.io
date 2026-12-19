import { Download, FlaskConical, GraduationCap, Layers, LayoutGrid, Mail, User, type LucideIcon } from 'lucide-react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/cn'

const links: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: 'about', label: 'About', Icon: User },
  { id: 'research', label: 'Research', Icon: FlaskConical },
  { id: 'projects', label: 'Projects', Icon: LayoutGrid },
  { id: 'skills', label: 'Skills', Icon: Layers },
  { id: 'education', label: 'Education', Icon: GraduationCap },
  { id: 'contact', label: 'Contact', Icon: Mail },
]

const sectionIds = links.map((l) => l.id)

const iconLink =
  'grid h-11 w-11 place-items-center rounded-btn border text-white/70 transition-colors duration-150 hover:bg-white/[0.12] hover:text-white'

export function SideRail() {
  const active = useActiveSection(sectionIds)

  return (
    <nav
      aria-label="Sections"
      className="glass sticky top-5 hidden w-[72px] flex-none flex-col items-center gap-2 rounded-[28px] border-white/10 bg-rail py-4 md:flex"
    >
      <a
        href="/#top"
        aria-label={`${profile.initials}: ${profile.name}, back to top`}
        className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-white font-display text-xs font-bold tracking-[0.02em] text-black hover:text-black"
      >
        {profile.initials}
      </a>
      {links.map(({ id, label, Icon }) => {
        const isActive = active === id
        return (
          <a
            key={id}
            href={`/#${id}`}
            aria-label={label}
            title={label}
            aria-current={isActive ? 'location' : undefined}
            className={cn(iconLink, isActive ? 'border-white/[0.14] bg-white/[0.08] text-white' : 'border-transparent')}
          >
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
          </a>
        )
      })}
      <a
        href={profile.cvUrl}
        download
        aria-label="Download CV"
        title="Download CV"
        className={cn(iconLink, 'mt-10 border-transparent')}
      >
        <Download size={20} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </nav>
  )
}
