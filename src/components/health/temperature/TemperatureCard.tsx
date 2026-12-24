import "./TemperatureCard.css";

export type TemperatureCardComp = {
  temperatureDeg: number | null
}

export function TemperatureCard({ temperatureDeg } : TemperatureCardComp) {
  return (
    <div className="temperatureStat">
        <strong>{temperatureDeg !== null ? temperatureDeg : "--"}</strong>
        <span>°C</span>
    </div>
  )
}
