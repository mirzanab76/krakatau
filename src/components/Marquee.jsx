export default function Marquee() {
  const Segment = () => (
    <span>
      Specialty Coffee <i className="dot">❂</i> Fresh Bakery <i className="dot">❂</i> Japanese Vibe{' '}
      <i className="dot">❂</i> Vinyl &amp; Antiques <i className="dot">❂</i> Aesthetic Spots <i className="dot">❂</i>{' '}
    </span>
  )
  return (
    <div className="marquee">
      <div className="track">
        <Segment />
        <Segment />
      </div>
    </div>
  )
}
