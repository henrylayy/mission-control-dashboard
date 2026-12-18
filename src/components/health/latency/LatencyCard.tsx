import "./LatencyCard.css";

export type LatencyCardComp = {
  latencyTime: number
}

// TO ADD : logic for latency state
export function LatencyCard({ latencyTime } : LatencyCardComp) {
  // to determine units of latency
  return (
    <div className="latencyCard">
      <div className="header">
          <h1>Latency</h1>
          <p>NORMAL</p>
      </div>

      <div className="latencyStat">
          <strong>{latencyTime}</strong>
          <span>ms</span>
      </div>

    </div>
  )
}