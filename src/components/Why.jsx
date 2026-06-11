import { features } from '../data'

export default function Why() {
  return (
    <section className="block" id="why">
      <div className="wrap">
        <div className="tac" data-animate>
          <div className="eyebrow row-center">魅力 · Mengapa Krakatau</div>
          <h2 className="title">
            Enam alasan untuk
            <br />
            <em>jatuh cinta</em>
          </h2>
        </div>
        <div className="cards">
          {features.map((f, i) => (
            <article className="card" data-animate key={i}>
              <div className="num">{f.n}</div>
              <div className="ic">{f.ic}</div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
