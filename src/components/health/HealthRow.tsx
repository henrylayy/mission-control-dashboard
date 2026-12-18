import "./HealthRow.css"

import { BatteryCard, type BatteryCardComp } from "./battery/BatteryCard";
import { LatencyCard, type LatencyCardComp } from "./latency/LatencyCard";
import { SignalCard, type SignalCardComp } from "./signal/SignalCard";
import { TemperatureCard, type TemperatureCardComp } from "./temperature/TemperatureCard";

export type HealthRowItems = {
  telemetry: {
    charging: BatteryCardComp["charging"],
    batteryPercent: BatteryCardComp["batteryPercent"],
    temperatureDeg: TemperatureCardComp["temperatureDeg"],
    latencyTime: LatencyCardComp["latencyTime"],
    signalTime: SignalCardComp["signalTime"]
  }
}

export function HealthRow({ telemetry } : HealthRowItems) {
  return (
    <div className="healthRow">
      <BatteryCard 
        charging={telemetry.charging}
        batteryPercent={telemetry.batteryPercent}
      />
      <TemperatureCard
        temperatureDeg={telemetry.temperatureDeg}
      />
      <LatencyCard
        latencyTime={telemetry.latencyTime}
      />
      <SignalCard
        signalTime={telemetry.signalTime}
      />
    </div>
  )
}