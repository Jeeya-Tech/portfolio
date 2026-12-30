import type { ReactNode } from "react";

const base = 'group inline-flex items-center gap-2 rounded-md front-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
const sizes = { md: 'px-5 py-2.5 text-sm', sm: 'px-4 py-2 text-sm' }
const variants = {
    solid: 'bg-accent text-on-accent hover:bg-fg hover:text-bg',
    ghost: 'border border-line hover:border-accent hover:bg-surface',
}
export const buttonStyles = (variant: keyof typeof variants = 'solid', size: keyof typeof sizes = 'md') => `${base} ${sizes[size]} ${variants[variant]}`

interface Props { href: string; variant?: keyof typeof variants; size?: keyof typeof sizes; children: ReactNode; onClick?: () => void }

export function Button({ href, variant = 'solid', size = 'md', children, onClick }: Props) {
    return <a href={href} onClick={onClick} className={buttonStyles(variant, size)}>{children}</a>
}