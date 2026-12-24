import "./LatencyCard.css";

export type LatencyCardComp = {
  latencyTime: number | null
}

export function LatencyCard({ latencyTime } : LatencyCardComp) {
  return (
    <div className="latencyStat">
      <strong>{latencyTime !== null ? latencyTime : "--"}</strong>
      <span>ms</span>
    </div>
  )
}
