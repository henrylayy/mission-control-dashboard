import "./LatencyCard.css";

export type LatencyCardComp = {
  latencyTime: number | null
}

export function LatencyCard({ latencyTime } : LatencyCardComp) {
  // to determine units of latency
  return (
    <div className="latencyStat">
      <strong>{latencyTime !== null ? latencyTime : "--"}</strong>
      <span>ms</span>
    </div>
  )
}
