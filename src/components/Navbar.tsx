import { useState } from 'react'
import { Link } from 'react-router'

const links = [
    { label: 'Work', to: '/#work' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '#contact' },
]
export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header className="mx-auto max-w-6xl px-6 py-5">
            <nav className="flex items-center justify-between">
                <Link to="/" className="font-display text-2xl tracking-wide">Doyin Yussuf</Link>
                <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
                    {open ? 'Close' : 'Menu'}
                </button>
                <ul className={`${open ? 'flex' : 'hidden'} absolute left-0 top-16 z-10 w-full flex-col gap-4 bg-ink p-6 md:static md:flex md:w-auto md:flex-row md:p-0`}>
                    {links.map((link) => (
                        <li key={link.label}>
                            <Link to={link.to} onClick={() => setOpen(false)} className="hover:text-lime">
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}