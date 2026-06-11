import { smoothTo } from '../util'

const chars = 'Krakatau'.split('')

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="kanji">コーヒー ・ ベーカリー</div>
      <h1>
        {chars.map((ch, i) => (
          <span className="ch" key={i}>
            {ch}
          </span>
        ))}
      </h1>
      <div className="sub">Japanese Coffee &amp; Bakery · Banyuwangi</div>
      <p className="desc">
        Tempat di mana ketenangan Jepang bertemu kehangatan kopi Nusantara. Diseduh dengan hati, disajikan di antara
        barang antik yang bercerita.
      </p>
      <div className="cta">
        <a className="btn btn-gold" href="#menu" onClick={(e) => smoothTo(e, '#menu')}>
          Lihat Menu
        </a>
        <a className="btn btn-ghost" href="#about" onClick={(e) => smoothTo(e, '#about')}>
          Jelajahi Krakatau
        </a>
      </div>
      <div className="scroll-cue">
        <div className="mouse" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
