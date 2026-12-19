import { cn } from '../../lib/cn'

/** Glass placeholder that becomes an <img> once a source is set in profile.ts. */
export function PictureSlot({
  src,
  alt,
  label,
  className,
  eager = false,
}: {
  src?: string
  alt: string
  label: string
  className?: string
  eager?: boolean
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('object-cover', className)}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={`${label} (image coming soon)`}
      className={cn('grid place-items-center text-[13px] text-white/75', className)}
    >
      {label}
    </div>
  )
}
