import "./BatteryCard.css";

export type BatteryCardComp = {
  charging: boolean | null,
  batteryPercent: number
}

declare module "react" {
  interface CSSProperties {
    "--circle-rotation": number;
  }
}

// TO ADD : logic for gauge rotation to link with this later
export function BatteryCard({ batteryPercent } : BatteryCardComp) {
  return (
    <div 
      className="progressWrapper"
      style={{"--circle-rotation": batteryPercent}}
    >
      <div className="bg"></div>
      <div className="progress"></div>
      <div className="circle"></div>

      <div className="data">
        <h1>{batteryPercent !== null ? batteryPercent : "--"}%</h1>
      </div>
    </div>
  );
}