import "./HealthRow.css"

import { BatteryCard } from "./BatteryCard";
import { LatencyCard } from "./LatencyCard";
import { SignalCard } from "./SignalCard";
import { TemperatureCard } from "./TemperatureCard";

export function HealthRow() {
  return (
    <div className="healthRow">
      <BatteryCard/>
      <TemperatureCard/>
      <LatencyCard/>
      <SignalCard/>
    </div>
  )
}