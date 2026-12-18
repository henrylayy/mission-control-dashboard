import "./LatencyCard.css";

export function LatencyCard() {
  // to determine units of latency
  return (
    <div className="latencyCard">
      <div className="header">
          <h1>Latency</h1>
          <p>NORMAL</p>
      </div>

      <div className="latencyStat">
          <strong>000</strong>
          <span>ms</span>
      </div>

    </div>
  )
}