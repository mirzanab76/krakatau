import { navLinks, MAPS, WA } from '../data'
import { smoothTo } from '../util'

export default function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div>
          <div className="brand">
            <span className="jp">火山</span> Krakatau
          </div>
          <p>
            Japanese Coffee &amp; Bakery di Banyuwangi. Tempat di mana kopi, seni, dan ketenangan berpadu menjadi satu
            pengalaman.
          </p>
        </div>
        <div className="foot-col">
          <h5>Jelajah</h5>
          {navLinks.map(([h, t]) => (
            <a key={h} href={h} onClick={(e) => smoothTo(e, h)}>
              {t}
            </a>
          ))}
        </div>
        <div className="foot-col">
          <h5>Kontak</h5>
          <a href={MAPS} target="_blank" rel="noopener">
            Google Maps
          </a>
          <a href={WA} target="_blank" rel="noopener">
            WhatsApp · 0812-3899-3229
          </a>
          <a href={MAPS} target="_blank" rel="noopener">
            Kemiren, Banyuwangi
          </a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} Krakatau Coffee &amp; Bakery. All rights reserved.</span>
        <span>Crafted with ☕ &amp; 🌸</span>
      </div>
    </footer>
  )
}
