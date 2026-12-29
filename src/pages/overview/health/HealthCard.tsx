import React from "react";
import { BatteryCard, type BatteryCardComp } from "./battery/BatteryCard";
import { LatencyCard, type LatencyCardComp } from "./latency/LatencyCard";
import { SignalCard, type SignalCardComp } from "./signal/SignalCard";
import { TemperatureCard, type TemperatureCardComp } from "./temperature/TemperatureCard";
import { formatBatteryState, formatLatencyState, formatSignalState, formatTemperatureState, type ComponentStatus } from "../../../helpers/telemetryStateHelper"
import "./HealthCard.css";

type HealthCardComp = {
  title: string,
  children: React.ReactNode
}

export function HealthCard({ title, children } : HealthCardComp) {
  const formattedHealthState = formatHealthState(children);

  return (
    <div className="baseCard healthCard">
      <div className="healthCardHeader">
        <h1>{title}</h1>
        <p className={formattedHealthState.stateColour}>{formattedHealthState.state}</p>
      </div>
      <div className="healthCardBody">
        {children}
      </div>
    </div>
  )
}

// HELPER FUNCTION : formats the state message + colour of each card
function formatHealthState(children: React.ReactNode) : ComponentStatus {
  const unknownState: ComponentStatus = { state: "UNKNOWN", stateColour: "state-unknown" };

  // 1st : children is valid element in React
  // 2nd : if any prop on the card is null/undefined, return UNKNOWN state
  if (
    (!React.isValidElement(children)) ||
    (Object.values(children.props as Record<string, unknown>).some((v) => v == null))
  ) {
    return unknownState;
  }
  
  if (children.type === BatteryCard) {
    return formatBatteryState(children.props as BatteryCardComp);
  } else if (children.type === TemperatureCard) {
    return formatTemperatureState(children.props as TemperatureCardComp);
  } else if (children.type === LatencyCard) {
    return formatLatencyState(children.props as LatencyCardComp);
  } else if (children.type === SignalCard) {
    return formatSignalState(children.props as SignalCardComp);
  }

  return unknownState;
}
