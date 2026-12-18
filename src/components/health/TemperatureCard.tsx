import "./TemperatureCard.css";

export function TemperatureCard() {
  return (
    <div className="temperatureCard">
      <div className="header">
          <h1>Temperature</h1>
          <p>NORMAL</p>
      </div>

      <div className="temperatureStat">
          <strong>00.00</strong>
          <span>°C</span>
      </div>

    </div>
  )
}