import type { HealthRowItems } from "../health/HealthRow";
import type { MessagesCollection } from "../../message/messageStream/MessageStreamCard";
import { SummaryCard } from "./SummaryCard";
import { type SatelliteInfoComp } from "../../../hooks/useSatellite";
import type { DashboardPageComp } from "../DashboardPage";
import { beaconInfoCardInit, satelliteCardInit, alertCardInit, msgTransitCardInit } from "../../../helpers/summaryRowHelper";
import "./SummaryRow.css";

export type SummaryRowComp = {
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
