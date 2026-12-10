import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const links = ['About', 'Skills', 'Projects', 'Certifications', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="logo">{profile.name}</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'links open' : 'links'}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
