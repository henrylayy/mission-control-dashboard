import "./SignalCard.css";

export function SignalCard() {
  return (
    <div className="signalCard">
      <div className="header">
          <h1>Signal</h1>
          <p>NORMAL</p>
      </div>

      <div className="signalStat">
        <strong>7</strong>
        <span>/ 10</span>
      </div>


      <div className="progressBar">
        <div className="segmented-bar" data-progress="7">
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
        </div>
      </div>
    </div>
  )
}