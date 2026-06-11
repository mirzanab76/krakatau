import { stats } from '../data'

export default function Stats() {
  return (
    <section className="block" id="stats">
      <div className="wrap">
        <div className="stats">
          {stats.map((s, i) => (
            <div className="stat" data-animate key={i}>
              <div className="v">{s.v}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
