import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { buttonClasses, type Size, type Variant } from './buttonClasses'

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }

export function ButtonLink({ variant, size, className, ...props }: LinkProps) {
  return <a className={buttonClasses(variant, size, className)} {...props} />
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }

export function Button({ variant, size, className, type = 'button', ...props }: BtnProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />
}
