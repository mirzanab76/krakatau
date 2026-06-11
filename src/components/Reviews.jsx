import { quotes } from '../data'

export default function Reviews() {
  return (
    <section className="block" id="reviews">
      <div className="wrap">
        <div className="tac" data-animate>
          <div className="eyebrow row-center">お客様の声 · Kata Mereka</div>
          <h2 className="title">
            Dicintai para <em>pengunjung</em>
          </h2>
        </div>
        <div className="quotes">
          {quotes.map((q, i) => (
            <blockquote className="quote" data-animate key={i}>
              <div className="stars">{q.s}</div>
              <p>{q.q}</p>
              <div className="who">
                <b>{q.w}</b> · {q.m}
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
