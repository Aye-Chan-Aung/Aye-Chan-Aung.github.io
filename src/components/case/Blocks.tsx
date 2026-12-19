import type { Block } from '../../data/caseStudies'
import { cn } from '../../lib/cn'
import { Dot } from '../ui/Dot'
import { Inline } from './Inline'

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="m-0 max-w-[72ch] text-base leading-[1.7] text-white/[0.78]">
          <Inline text={block.text} />
        </p>
      )

    case 'list':
      return (
        <ul className="m-0 flex max-w-[72ch] list-none flex-col gap-3 p-0">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 leading-[1.65] text-white/[0.78]">
              <Dot color="yellow" className="mt-[9px]" />
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'steps':
      return (
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {block.items.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[18px] border border-white/[0.08] bg-white/[0.04] px-4 py-3"
            >
              <span
                aria-hidden="true"
                className="grid h-8 w-8 flex-none place-items-center rounded-full border border-white/[0.14] bg-cat-ai-tile font-display text-sm font-semibold text-cat-ai-icon"
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-[1_1_260px]">
                <p className="m-0 text-[15px] font-semibold">{step.title}</p>
                <p className="m-0 text-sm leading-[1.55] text-white/[0.68]">
                  <Inline text={step.detail} />
                </p>
              </div>
              {step.note && (
                <span className="ml-12 font-mono text-xs text-white/55 sm:ml-auto">{step.note}</span>
              )}
            </li>
          ))}
        </ol>
      )

    case 'table':
      return (
        <figure className="m-0">
          <div className="overflow-x-auto rounded-tile border border-white/[0.1]">
            <table className={cn('w-full border-collapse text-left text-sm', block.head.length > 3 && 'min-w-[520px]')}>
              {block.caption && <caption className="px-4 pb-1 pt-3 text-left text-[13px] text-white/60">{block.caption}</caption>}
              <thead>
                <tr className="bg-white/[0.04]">
                  {block.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className={cn('border-t border-white/[0.08]', block.highlight === r && 'bg-white/[0.05]')}>
                    {row.map((cell, c) => {
                      const Tag = c === 0 ? 'th' : 'td'
                      return (
                        <Tag
                          key={c}
                          scope={c === 0 ? 'row' : undefined}
                          className={cn(
                            'px-4 py-3 align-top',
                            c === 0 ? 'font-medium text-white' : 'text-white/[0.78]',
                            block.highlight === r && c > 0 && 'font-semibold text-lime',
                          )}
                        >
                          <Inline text={cell} />
                        </Tag>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )

    case 'figure':
      return (
        <figure className={cn('m-0', block.height / block.width > 0.6 && 'max-w-[560px]')}>
          <div className="overflow-hidden rounded-tile border border-white/[0.12] bg-white p-2">
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-2.5 text-[13px] leading-[1.5] text-white/60">{block.caption}</figcaption>
        </figure>
      )

    case 'callout':
      return (
        <aside className="max-w-[72ch] rounded-[18px] border border-yellow/25 bg-yellow/[0.06] px-5 py-4">
          {block.title && <p className="mb-1 mt-0 text-xs font-semibold uppercase tracking-[0.1em] text-yellow">{block.title}</p>}
          <p className="m-0 leading-[1.65] text-white/[0.85]">
            <Inline text={block.text} />
          </p>
        </aside>
      )

    case 'code':
      return (
        <pre className="m-0 overflow-x-auto rounded-[18px] border border-white/[0.08] bg-black/30 p-4 font-mono text-[13px] leading-[1.7] text-white/[0.85]">
          <code>{block.text}</code>
        </pre>
      )
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  )
}
