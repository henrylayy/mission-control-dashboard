import "./BatteryCard.css";

export type BatteryCardComp = {
  charging: boolean | null,
  batteryPercent: number | null
}

declare module "react" {
  interface CSSProperties {
    "--circle-rotation": number;
  }
}

export function BatteryCard({ charging, batteryPercent } : BatteryCardComp) {
  return (
    <div 
      className="progressWrapper"
      style={{"--circle-rotation": validBatteryPercent(batteryPercent) }}
    >
      <div className="bg"></div>
      <div className={`progress ${charging ? "state-batt-charging" : "state-batt-charged"}`}></div>
      <div className="circle"></div>

      <div className="data">
        <h1>{batteryPercent !== null ? batteryPercent : "--"}%</h1>
      </div>
    </div>
  );
}

// HELPER FUNCTION : determines if battery percent is valid for gauge
function validBatteryPercent(batteryPercent: number | null): number {
  if (batteryPercent === null) {
    return 0;
  } else {
    return batteryPercent;
  }
}
