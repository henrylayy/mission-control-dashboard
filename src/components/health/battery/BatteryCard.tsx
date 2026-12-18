import "./BatteryCard.css";

export function BatteryCard() {
  return (
    <div className="batteryCard">
      <div className="header">
        <h1>Battery Status</h1>
        <p>CHARGED</p>
      </div>

      <div className="progressWrapper">
        <div className="bg"></div>
        <div className="progress"></div>
        <div className="circle"></div>

        <div className="data">
          <h1>69%</h1>
        </div>
      </div>
    </div> 
  );
}