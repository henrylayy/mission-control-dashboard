import { HealthCard } from "../HealthCard";
import "./LatencyCard.css";

export type LatencyCardComp = {
  latencyTime: number
}

// TO ADD : logic for latency state
export function LatencyCard({ latencyTime } : LatencyCardComp) {
  // to determine units of latency
  return (
    <HealthCard title="Latency" status="NORMAL">
      <div className="latencyStat">
        <strong>{latencyTime}</strong>
        <span>ms</span>
      </div>
    </HealthCard>
  )
}