import { MAPS } from '../data'
import { smoothTo } from '../util'

export default function Final() {
  return (
    <section className="final">
      <div className="wrap" data-animate>
        <div className="kanji">ようこそ</div>
        <h2>
          Waktunya
          <br />
          melambat.
        </h2>
        <p>Datang, seduh momenmu, dan biarkan Krakatau menemani secangkir cerita berikutnya.</p>
        <div className="cta">
          <a className="btn btn-gold" href={MAPS} target="_blank" rel="noopener">
            Rencanakan Kunjungan
          </a>
          <a className="btn btn-ghost" href="#menu" onClick={(e) => smoothTo(e, '#menu')}>
            Lihat Menu
          </a>
        </div>
      </div>
    </section>
  )
}
