import { menu } from '../data'

function Price({ h, c }) {
  return (
    <span className="pr">
      {h && (
        <span>
          {h}K <small>H</small>
        </span>
      )}
      {h && c && <span> · </span>}
      {c && (
        <span>
          {c}K <small>C</small>
        </span>
      )}
    </span>
  )
}

export default function Menu() {
  return (
    <section className="block" id="menu">
      <div className="wrap">
        <div className="tac" data-animate>
          <div className="eyebrow row-center">メニュー · Daftar Menu</div>
          <h2 className="title">
            Diseduh dengan <em>ketelitian</em>
          </h2>
          <p className="lead lead-center">Harga dalam ribuan Rupiah. H — Hot, C — Cold.</p>
        </div>
        <div className="menu-grid">
          {menu.map((col, i) => (
            <div className="menu-col" data-animate key={i}>
              <h3>{col.jp}</h3>
              <div className="cat">{col.cat}</div>
              {col.items.map((it, j) => (
                <div className="mitem" key={j}>
                  <span className="nm">
                    {it.n}
                    {it.star && <span className="star-gold"> ★</span>}
                  </span>
                  <span className="ln" />
                  <Price h={it.h} c={it.c} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="menu-note">
          ★ Kopi Susu Gula Aren — signature favorit pengunjung · Rp 25.000–50.000 per orang
        </p>
      </div>
    </section>
  )
}
