import { HealthCard } from "../HealthCard";
import "./BatteryCard.css";

export type BatteryCardComp = {
  charging: boolean
  batteryPercent: number
}

declare module "react" {
  interface CSSProperties {
    "--circle-rotation": number;
  }
}

// TO ADD : logic for when battery is 0%
// TO ADD : logic for gauge rotation to link with this later
export function BatteryCard({ charging, batteryPercent } : BatteryCardComp) {
  let label = "CHARGED";
  if (charging) {
    label = "CHARGING";
  }

  return (
    <HealthCard title="Battery" status={label}>
      <div 
        className="progressWrapper"
        style={{"--circle-rotation": batteryPercent}}
      >
        <div className="bg"></div>
        <div className="progress"></div>
        <div className="circle"></div>

        <div className="data">
          <h1>{batteryPercent}%</h1>
        </div>
      </div>
    </HealthCard> 
  );
}