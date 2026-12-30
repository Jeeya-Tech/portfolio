export const NAV_LINKS = ['Home', 'Experience', 'Skills', 'Projects', 'About', 'Contact'] as const
export const NAV_IDS: string[] = NAV_LINKS.map((l) => l.toLowerCase())
export const toId = (label: string) => label.toLowerCase()
