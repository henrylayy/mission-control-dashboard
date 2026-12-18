import { HealthCard } from "../HealthCard";
import "./TemperatureCard.css";

export type TemperatureCardComp = {
  temperatureDeg: number
}

// TO ADD : logic for temperature state
export function TemperatureCard({ temperatureDeg } : TemperatureCardComp) {
  return (
    <HealthCard title="Temperature" status="NORMAL">
      <div className="temperatureStat">
          <strong>{temperatureDeg}</strong>
          <span>°C</span>
      </div>

    </HealthCard>
  )
}