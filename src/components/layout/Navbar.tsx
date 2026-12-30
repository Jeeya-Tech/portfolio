import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {NAV_LINKS, toId, NAV_IDS} from '../../lib/nav'
import { useActiveSection } from "../../hooks/useActiveSection"
import { Button } from "../ui/Button"
import { Menu, X } from "lucide-react"

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const active = useActiveSection(NAV_IDS)

    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 8)
        on()
        window.addEventListener('scroll', on, { passive: true })
        return () => window.removeEventListener('scroll', on)
    }, [])

    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/85 backdrop-blur' : ''}`}>
            <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
                <a href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight">
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-xs text-on-accent">JT</span>Jeeya Tandel
                </a>
                <ul className="hidden items-center gap-1 text-sm md:flex">
                    {NAV_LINKS.map((l) => (
                        <li key={l}>
                            <a href={`#${toId(l)}`} className={`relative block px-3 py-4 transition-colors ${active === toId(l) ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                                {l}
                                {active === toId(l) && <motion.span layoutId="nav-underline" className="absolute inset-x-3 bottom-2.5 h-px bg-accent" />}
                            </a>
                        </li>
                    ))}
                    <li className="pl-1"><Button href="#contact" size="sm">Let's Talk</Button></li>
                </ul>
                <div className="flex items-center gap-3 md:hidden">
                    <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
                </div>
            </nav>
            <AnimatePresence>
                {open && (
                    <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden px-5 md:hidden">
                        {NAV_LINKS.map((l) => <li key={l}><a href={`#${toId(l)}`} onClick={() => setOpen(false)} className="block py-2.5 text-lg">{l}</a></li>)}
                        <li className="py-3"><Button href="#contact" onClick={() => setOpen(false)}>Let's Talk</Button></li>
                    </motion.ul>
                )}
            </AnimatePresence>
        </header> 
    )
}