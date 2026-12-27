import type { HealthRowItems } from "../health/HealthRow";
import type { MessagesCollection } from "../../message/messageStream/MessageStreamCard";
import { SummaryCard, type SummaryCardComp } from "./SummaryCard";
import { type SatelliteInfoComp } from "../../../hooks/useSatellite";
import type { DashboardPageComp } from "../DashboardPage";
import "./SummaryRow.css";

type SummaryRowComp = {
  beaconInfo: DashboardPageComp["beaconInfo"],
  telemetry: HealthRowItems["telemetry"],
  messages: MessagesCollection["messages"],
  satelliteInfo: SatelliteInfoComp | null
}

export function SummaryRow({ beaconInfo, telemetry, messages, satelliteInfo }: SummaryRowComp) {
  const beaconInfoCard = beaconInfoCardInit(beaconInfo);
  const satelliteCard = satelliteCardInit(satelliteInfo);
  const alertCard = alertCardInit(telemetry);
  const msgTransitCard = msgTransitCardInit(messages);

  return (
    <div className="summaryRow">
      <SummaryCard {...beaconInfoCard} />
      <SummaryCard {...satelliteCard} />
      <SummaryCard {...alertCard} />
      <SummaryCard {...msgTransitCard} />
    </div>
  );
}

function beaconInfoCardInit(beaconInfo: SummaryRowComp["beaconInfo"]): SummaryCardComp {
  if (beaconInfo?.sendMode === null && beaconInfo?.beaconType === null) {
    return { label: "Beacon Information", value: "N/A", desc: "Send Mode · Type"};
  }

  return { label: "Beacon Information", value: `${beaconInfo?.sendMode} · ${beaconInfo?.beaconType}`, desc: "Send Mode · Type"};
}

function satelliteCardInit(satelliteInfo: SummaryRowComp["satelliteInfo"]): SummaryCardComp {
  if (!satelliteInfo?.status) {
    return { label: "Satellite Status", value: "UNAVAILABLE", desc: "Invalid satellite UID" };
  }

  const possibleState: Record<string, SummaryCardComp> = {
    active: { label: "Satellite Status", value: "ACTIVE", desc: `${satelliteInfo.name} · ${satelliteInfo.missionDuration}` },
    decommisioned: { label: "Satellite Status", value: "DECOMMISIONED", desc: `${satelliteInfo.name} · ${satelliteInfo.missionDuration}` },
    launched: { label: "Satellite Status", value: "LAUNCHED", desc: `${satelliteInfo.name} · ${satelliteInfo.missionDuration}` },
    manufacturing: { label: "Satellite Status", value: "MANUFACTURING", desc: `${satelliteInfo.name} · ${satelliteInfo.missionDuration}` },
    pre_launch: { label: "Satellite Status", value: "PRE-LAUNCH", desc: `${satelliteInfo.name} · ${satelliteInfo.missionDuration}` },
  }

  return possibleState["decommisioned"];
}

// HELPER FUNCTION : initalises `Alert Card` in Summary Row
// Includes warning + critical state to determine numAlerts
// can cross relation with stateHelper.ts LATER
function alertCardInit(telemetry: HealthRowItems["telemetry"]): SummaryCardComp {
  let numAlerts: number = 0;

  // using != instead of !== to also capture undefined
  
  // for battery its alert below 20% is assumed "critical"
  if (telemetry.batteryPercent != null && telemetry.batteryPercent <= 20) {
    numAlerts += 1;
  }

  if (telemetry.temperatureDeg != null && (telemetry.temperatureDeg < -35 || telemetry.temperatureDeg > 65)) {
    numAlerts += 1;
  }

  if (telemetry.latencyTime != null && telemetry.latencyTime > 50) {
    numAlerts += 1;
  }

  if (telemetry.signalTime != null && telemetry.signalTime < 7) {
    numAlerts += 1;
  }

  return { label: "Active Alerts", value: numAlerts, desc: `${numAlerts} active alerts` };
}

// HELPER FUNCTION: initialises `Message in Transit` Card in Summary Row
function msgTransitCardInit(messages: MessagesCollection["messages"]): SummaryCardComp {
  const numTransitMsg = (messages?.filter(m => m.killed === false)
    .filter(m => (m.direction === "upstream" && m.currentNode !== "obc") || 
    (m.direction === "downstream" && m.currentNode !== "mission_control")).length) ?? 0;

  return { label: "Messages in Transit", value: numTransitMsg, desc: `${numTransitMsg} messsages transiting` }
}
