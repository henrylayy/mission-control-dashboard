import { HealthCard } from "../HealthCard";
import "./SignalCard.css";

export type SignalCardComp = {
  signalTime: number
}

// TO ADD : logic for state of signal
export function SignalCard({ signalTime } : SignalCardComp) {
  return (
    <HealthCard title="Signal" status="NORMAL">
      <div className="signalStat">
        <strong>{signalTime}</strong>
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
    </HealthCard>
  )
}