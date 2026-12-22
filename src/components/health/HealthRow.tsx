import { HealthCard } from "./HealthCard";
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
      <HealthCard title="Battery">
        <BatteryCard 
          charging={telemetry.charging}
          batteryPercent={telemetry.batteryPercent}
        />
      </HealthCard>
      <HealthCard title="Temperature">
        <TemperatureCard temperatureDeg={telemetry.temperatureDeg}/>
      </HealthCard>
      <HealthCard title="Latency">
        <LatencyCard latencyTime={telemetry.latencyTime}/>
      </HealthCard>
      <HealthCard title="Signal">
        <SignalCard signalTime={telemetry.signalTime}/>
      </HealthCard>
    </div>
  )
}
