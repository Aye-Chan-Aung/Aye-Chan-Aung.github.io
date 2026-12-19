import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './icons'
import { buttonClasses } from './ui/buttonClasses'

const roundIcon =
  'grid h-11 w-11 place-items-center rounded-full text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-white/[0.18] hover:text-white motion-reduce:hover:translate-y-0'

export function TopBar() {
  return (
    <header className="flex items-center gap-3 px-2 pb-1 pt-2">
      <p className="m-0 hidden font-display text-heading md:block">{profile.name}</p>
      <div className="ml-auto flex items-center gap-1.5">
        <a href={`mailto:${profile.links.email}`} aria-label="Email" className={roundIcon}>
          <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a href={profile.links.github} aria-label="GitHub" className={roundIcon}>
          <GitHubIcon />
        </a>
        <a href={profile.links.linkedin} aria-label="LinkedIn" className={roundIcon}>
          <LinkedInIcon />
        </a>
        <a href={profile.cvUrl} download className={buttonClasses('primary', 'md', 'ml-1.5 !min-h-[44px] !px-[18px] text-sm')}>
          Resume
        </a>
      </div>
    </header>
  )
}
