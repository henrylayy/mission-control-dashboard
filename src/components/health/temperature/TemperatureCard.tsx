import "./TemperatureCard.css";

export type TemperatureCardComp = {
  temperatureDeg: number
}

// TO ADD : logic for temperature state
export function TemperatureCard({ temperatureDeg } : TemperatureCardComp) {
  return (
    <div className="temperatureCard">
      <div className="header">
          <h1>Temperature</h1>
          <p>NORMAL</p>
      </div>

      <div className="temperatureStat">
          <strong>{temperatureDeg}</strong>
          <span>°C</span>
      </div>

    </div>
  )
}