import { m } from 'framer-motion'
import { Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { contact, profile } from '../data/profile'
import { useReveal } from '../hooks/useReveal'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Button } from './ui/Button'

const linkRow =
  'flex min-h-14 items-center gap-3 rounded-[18px] border border-white/[0.12] bg-white/[0.08] px-4 text-white transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-white/[0.18] hover:text-white motion-reduce:hover:translate-y-0 break-all'

const fieldClass =
  'rounded-btn border border-white/[0.14] bg-field px-4 font-sans text-base text-white'

export function Contact() {
  const reveal = useReveal()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  // No backend: open the visitor's mail app with the message pre-filled.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${name || 'a visitor'}`
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`
    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const githubHandle = profile.links.github.replace(/^https?:\/\//, '')

  return (
    <m.section
      {...reveal}
      id="contact"
      aria-labelledby="contact-heading"
      className="glass relative flex flex-wrap gap-8 overflow-hidden p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] md:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-[120px] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(232,128,70,0.35)_0%,rgba(232,128,70,0)_65%)]"
      />
      <div className="relative min-w-0 flex-[1_1_380px]">
        <h2 id="contact-heading" className="mb-3.5 mt-0 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-display">
          {contact.heading}
        </h2>
        <p className="mb-7 mt-0 max-w-[440px] text-[17px] text-white/[0.72]">{contact.body}</p>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          <li>
            <a href={`mailto:${profile.links.email}`} className={linkRow}>
              <Mail size={20} strokeWidth={1.75} aria-hidden="true" className="flex-none" />
              {profile.links.email}
            </a>
          </li>
          <li>
            <a href={profile.links.github} className={linkRow}>
              <GitHubIcon className="flex-none" />
              {githubHandle}
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} className={linkRow}>
              <LinkedInIcon className="flex-none" />
              LinkedIn · {profile.name}
            </a>
          </li>
        </ul>
      </div>

      <form
        onSubmit={handleSubmit}
        aria-label="Contact form"
        className="relative flex min-w-0 flex-[1_1_380px] flex-col gap-4 rounded-[26px] border border-white/10 bg-white/[0.06] p-5 md:p-[26px]"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-name" className="text-[13px] font-medium">
            Name
          </label>
          <input
            id="c-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${fieldClass} min-h-12`}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-email" className="text-[13px] font-medium">
            Email
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${fieldClass} min-h-12`}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-msg" className="text-[13px] font-medium">
            Message
          </label>
          <textarea
            id="c-msg"
            name="message"
            rows={5}
            placeholder="Tell me about the role or project"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${fieldClass} resize-y py-3.5 leading-normal`}
          />
        </div>
        <Button type="submit" className="self-start">
          Send message
        </Button>
        <p className="m-0 text-xs text-white/60">Opens your email app with the message ready to send.</p>
      </form>
    </m.section>
  )
}
