import "./HealthRow.css"

import { BatteryCard } from "./battery/BatteryCard";
import { LatencyCard } from "./latency/LatencyCard";
import { SignalCard } from "./signal/SignalCard";
import { TemperatureCard } from "./temperature/TemperatureCard";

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