import "./SignalCard.css";

export type SignalCardComp = {
  signalTime: number | null
}

// TO ADD : logic for state of signal
export function SignalCard({ signalTime } : SignalCardComp) {
  const barColour = signalBarColour(signalTime);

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

// MAKE INTO A HELPER FUNCTION LATER - 'HealthCard.tsx' uses as well
type signalState = {
  state: string,
  stateColour: string
}

function signalBarColour(signalTime: number | null): signalState {
  let signalState = "unknown";
  if (signalTime! <= 4) {
    signalState = "critical"
  } else if (signalTime! > 4 && signalTime! < 7) {
    signalState = "warning";
  } else if (signalTime! >= 7) {
    signalState = "normal";
  }

  const possibleStates: Record<string, signalState> = {
    critical: { state: "CRITICAL", stateColour: "state-critical" },
    warning: { state: "WARNING", stateColour: "state-warning" },
    normal: { state: "NORMAL", stateColour: "state-normal" },
    unknown: { state: "UNKNOWN", stateColour: "state-unknown" }
  }

  return possibleStates[signalState];
}
