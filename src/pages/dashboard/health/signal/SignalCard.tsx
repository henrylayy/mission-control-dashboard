import { formatSignalState } from "../../../../helpers/telemetryStateHelper";
import "./SignalCard.css";

export type SignalCardComp = {
  signalTime: number | null
}

export function SignalCard({ signalTime } : SignalCardComp) {
  const barColour = formatSignalState({ signalTime });

  return (
    <div title="Signal">
      <div className="signalStat">
        <strong>{signalTime !== null ? signalTime : "--"}</strong>
        <span>/ 10</span>
      </div>

      <div className="signalBar">
        <div className="segmented-bar" data-colour={barColour.stateColour} data-progress={signalTime}>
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
