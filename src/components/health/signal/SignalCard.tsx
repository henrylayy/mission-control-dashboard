import "./SignalCard.css";

export type SignalCardComp = {
  signalTime: number | null
}

// TO ADD : logic for state of signal
export function SignalCard({ signalTime } : SignalCardComp) {
  return (
    <div title="Signal">
      <div className="signalStat">
        <strong>{signalTime !== null ? signalTime : "--"}</strong>
        <span>/ 10</span>
      </div>

      <div className="progressBar">
        <div className="segmented-bar" data-progress={signalTime}>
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
