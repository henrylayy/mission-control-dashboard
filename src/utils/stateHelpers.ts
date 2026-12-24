import type { BatteryCardComp } from "../pages/dashboard/health/battery/BatteryCard";
import type { LatencyCardComp } from "../pages/dashboard/health/latency/LatencyCard";
import type { SignalCardComp } from "../pages/dashboard/health/signal/SignalCard";
import type { TemperatureCardComp } from "../pages/dashboard/health/temperature/TemperatureCard";

export type ComponentStatus = {
  state: string,
  stateColour: string
}

// 1 : HEALTH CARD FORMATTERS (HealthCard.tsx)

export function formatBatteryState({ charging }: BatteryCardComp): ComponentStatus {
  let chargeState = "unknown";
  if (charging === true) {
    chargeState = "charging";
  } else if (charging === false) {
    chargeState = "charged"
  }

  const possibleStates: Record<string, ComponentStatus> = {
    charging: { state: "CHARGING", stateColour: "state-batt-charging" },
    charged: { state: "CHARGED", stateColour: "state-batt-charged" }
  }

  return possibleStates[chargeState];
}

export function formatTemperatureState({ temperatureDeg }: TemperatureCardComp): ComponentStatus {
  let temperatureState = "unknown";
  if (temperatureDeg! < -40 || temperatureDeg! > 70) {
    temperatureState = "critical";
  } else if (
    temperatureDeg! >= -40 && temperatureDeg! < -35 || temperatureDeg! > 65 && temperatureDeg! <= 70
  ) {
    temperatureState = "warning";
  } else if (temperatureDeg! >= -35 && temperatureDeg! <= 65) {
    temperatureState = "normal";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    critical: { state: "CRITICAL", stateColour: "state-critical" },
    warning: { state: "WARNING", stateColour: "state-warning" },
    normal: { state: "NORMAL", stateColour: "state-normal" }
  }

  return possibleStates[temperatureState];
}

export function formatLatencyState({ latencyTime }: LatencyCardComp): ComponentStatus {
  let latencyState = "unknown";
  if (latencyTime! > 100) {
    latencyState = "critical";
  } else if (latencyTime! > 50 && latencyTime! <= 100) {
    latencyState = "warning";
  } else if (latencyTime! >= 0 && latencyTime! <= 50) {
    latencyState = "normal";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    critical: { state: "CRITICAL", stateColour: "state-critical" },
    warning: { state: "WARNING", stateColour: "state-warning" },
    normal: { state: "NORMAL", stateColour: "state-normal" }
  }

  return possibleStates[latencyState];
}

export function formatSignalState({ signalTime }: SignalCardComp): ComponentStatus {
  // API states "Latest signal quality: 0 to 10"
  let signalState = "unknown";
  if (signalTime! <= 4) {
    signalState = "critical"
  } else if (signalTime! > 4 && signalTime! < 7) {
    signalState = "warning";
  } else if (signalTime! >= 7) {
    signalState = "normal";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    critical: { state: "CRITICAL", stateColour: "state-critical" },
    warning: { state: "WARNING", stateColour: "state-warning" },
    normal: { state: "NORMAL", stateColour: "state-normal" }
  }

  return possibleStates[signalState];
}

// 2 : MESSAGE LINE FORMATTER (MessageLine.tsx)

export function formatMessageState(direction: string, killed: boolean, currentNode: string): ComponentStatus {
  let msg: "killed" | "delivered" | "inTransit";
  if (killed === true) {
    msg = "killed";
  } else if (
    (killed === false && (direction === "upstream" && currentNode === "obc")) ||
    (killed === false && (direction === "downstream" && currentNode === "mission_control"))
  ) {
    msg = "delivered";
  } else {
    msg = "inTransit";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    delivered: { state: "DELIVERED", stateColour: "state-delivered" },
    inTransit: { state: "IN TRANSIT", stateColour: "state-transiting" },
    killed: { state: "KILLED", stateColour: "state-killed" },
  }

  return possibleStates[msg];
}

// 3 : ATTITUDE CARD FORMATTER (AttitudeCard.tsx)

export function formatCRCState(crc_state: boolean | null): ComponentStatus {
  let crc = "unknown";
  if (crc_state === true) {
    crc = "verified";
  } else if (crc_state === false) {
    crc = "unverifed";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    verified: { state: "VERIFIED", stateColour: "state-verified" },
    unverifed: { state: "UNVERIFIED", stateColour: "state-unverified" },
    unknown: { state: "UNKNOWN", stateColour: "state-unknown" }
  }

  return possibleStates[crc];
}

// 4 : STATUS HEADER STATE HELPERS (StatusHeader.tsx)

export function formatBeaconState(beaconState: string) : ComponentStatus {
  const possibleStates: Record<string, ComponentStatus> = {
    activated: { state: "ACTIVATED", stateColour: "state-activated"},
    deactivated: { state: "DEACTIVATED", stateColour: "state-deactivated"},
    not_activated: { state: "NOT ACTIVATED", stateColour: "state-not-activated" },
    unknown: { state: "UNKNOWN", stateColour: "state-unknown" }
  };

  return possibleStates[beaconState];
}

export function connectionLabelState(timeDiff: string): [label: string, isConnected: boolean]  {
  let label = "Disconnected";
  let isConnected = false;
  if (timeDiff !== "--") {
    label = "Connected";
    isConnected = true;
  }

  return [label, isConnected];
}
