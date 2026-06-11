export default function Loader({ done }) {
  return (
    <div className={'loader' + (done ? ' hide' : '')}>
      <div className="loader-mark">火山</div>
      <div className="loader-bar">
        <span />
      </div>
      <div className="loader-txt">Brewing experience</div>
    </div>
  )
}
