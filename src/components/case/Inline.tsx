import { Fragment, type ReactNode } from 'react'

const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g

/** Renders **bold**, *italic* and `code` inside case-study text. */
export function Inline({ text }: { text: string }): ReactNode {
  return text.split(pattern).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded-md bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.88em] text-white">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}
