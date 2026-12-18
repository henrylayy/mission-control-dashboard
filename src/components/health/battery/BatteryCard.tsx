import "./BatteryCard.css";

export type BatteryCardComp = {
  charging: boolean
  batteryPercent: number
}

export function BatteryCard({ charging, batteryPercent } : BatteryCardComp) {
  // TO ADD : logic for when battery is 0%
  // TO ADD : logic for gauge rotation to link with this later
  let label = "CHARGED";
  if (charging) {
    label = "CHARGING";
  }

  return (
    <div className="batteryCard">
      <div className="header">
        <h1>Battery Status</h1>
        <p>{label}</p>
      </div>

      <div className="progressWrapper">
        <div className="bg"></div>
        <div className="progress"></div>
        <div className="circle"></div>

        <div className="data">
          <h1>{batteryPercent}%</h1>
        </div>
      </div>
    </div> 
  );
}