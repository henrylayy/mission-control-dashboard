import React from "react";
import "./HealthCard.css";
import { BatteryCard, type BatteryCardComp } from "./battery/BatteryCard";
import { LatencyCard, type LatencyCardComp } from "./latency/LatencyCard";
import { SignalCard, type SignalCardComp } from "./signal/SignalCard";
import { TemperatureCard, type TemperatureCardComp } from "./temperature/TemperatureCard";

type HealthCardComp = {
  title: string,
  children: React.ReactNode
}

export function HealthCard({ title, children } : HealthCardComp) {
  const formattedHealthState = formatHealthState(children);

  return (
    <div className="healthCard">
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

// HELPER TYPE + FUNCTION
type healthState = {
  state: string,
  stateColour: string
}

function formatHealthState(children: React.ReactNode) : healthState {
  let possibleStates: Record<string, healthState>;
  const unknownState: healthState = { state: "UNKNOWN", stateColour: "state-unknown" };

  if (!React.isValidElement(children)) {
    return unknownState;
  }

  // One-liner: if any prop on the card is null or undefined, return UNKNOWN immediately
  if (Object.values(children.props as Record<string, unknown>).some((v) => v == null)) {
    return unknownState;
  }
  
  if (children.type === BatteryCard) {
    const { charging } = children.props as BatteryCardComp;

    let chargeState = "unknown";
    if (charging === true) {
      chargeState = "charging";
    } else if (charging === false) {
      chargeState = "charged"
    }

    possibleStates = {
      charging: { state: "CHARGING", stateColour: "state-batt-charging" },
      charged: { state: "CHARGED", stateColour: "state-batt-charged" }
    }

    return possibleStates[chargeState];
  } else if (children.type === TemperatureCard) {
    const { temperatureDeg } = children.props as TemperatureCardComp;

    // determined via https://satsearch.co/products/ant61-beacon-s
    let temperatureState = "unknown";
    if (temperatureDeg! < -40 || temperatureDeg! > 70) {
      temperatureState = "critical";
    } else if (
      temperatureDeg! >= -40 && temperatureDeg! < -35 || temperatureDeg! > 65 && temperatureDeg! <= 70
    ) {
      temperatureState = "warning";
    } else if (temperatureDeg! >= -35 && temperatureDeg! <= 65) {
      temperatureState = "normal"
    }
    
    possibleStates = {
      critical: { state: "CRITICAL", stateColour: "state-critical" },
      warning: { state: "WARNING", stateColour: "state-warning" },
      normal: { state: "NORMAL", stateColour: "state-normal" }
    }

    return possibleStates[temperatureState];
  } else if (children.type === LatencyCard) {
    const { latencyTime } = children.props as LatencyCardComp;

    let latencyState = "unknown";
    if (latencyTime! > 100) {
      latencyState = "critical";
    } else if (latencyTime! > 50 && latencyTime! <= 100) {
      latencyState = "warning";
    }
    if (latencyTime! >= 0 && latencyTime! <= 50) {
      latencyState = "normal";
    }

    possibleStates = {
      critical: { state: "CRITICAL", stateColour: "state-critical" },
      warning: { state: "WARNING", stateColour: "state-warning" },
      normal: { state: "NORMAL", stateColour: "state-normal" }
    }

    return possibleStates[latencyState];
  } else if (children.type === SignalCard) {
    const { signalTime } = children.props as SignalCardComp;

    // API states "Latest signal quality: 0 to 10"
    let signalState = "unknown";
    if (signalTime! <= 2) {
      signalState = "critical"
    } else if (signalTime! > 2 && signalTime! < 5) {
      signalState = "warning";
    } else if (signalTime! >= 5) {
      signalState = "normal";
    }
    
    possibleStates = {
      critical: { state: "CRITICAL", stateColour: "state-critical" },
      warning: { state: "WARNING", stateColour: "state-warning" },
      normal: { state: "NORMAL", stateColour: "state-normal" }
    }

    return possibleStates[signalState];
  }

  return unknownState;
}
