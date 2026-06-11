import { useEffect, useState } from 'react'
import { navLinks, MAPS, WA } from '../data'
import { smoothTo } from '../util'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handle = (e, id) => {
    smoothTo(e, id)
    setOpen(false)
  }

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <a href="#top" className="brand" onClick={(e) => handle(e, '#top')}>
        <span className="jp">火山</span> Krakatau
      </a>
      <nav className={'nav-links' + (open ? ' open' : '')}>
        {navLinks.map(([h, t]) => (
          <a key={h} href={h} onClick={(e) => handle(e, h)}>
            {t}
          </a>
        ))}
        <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">
          Hubungi
        </a>
      </nav>
      <a className="btn btn-gold" href={MAPS} target="_blank" rel="noopener">
        Kunjungi Kami
      </a>
      <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}
