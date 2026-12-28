import { SummaryRow } from "./summary/SummaryRow";
import { HealthRow } from "./health/HealthRow";
import { OrientationRow } from "./orientation/OrientationRow";
import { useOrientationTelemetry, useHealthTelemetry } from "../../hooks/useTelemetry";
import { useSatelliteInfo } from "../../hooks/useSatellite";
import type { MessageLineComp } from "../message/messageStream/MessageStreamLine";

export type DashboardPageComp = {
  beaconInfo: {
    uid: string | null,
    alias: string | null,
    satelliteUID: string | null,
    beaconType: string | null,
    sendMode: string | null
  },
  messageStream: MessageLineComp[] | undefined
}

export function DashboardPage({ beaconInfo, messageStream }: DashboardPageComp) {
  const healthTelemetry = useHealthTelemetry(beaconInfo.uid ?? "");
  const orientationTelemetry = useOrientationTelemetry(beaconInfo.uid ?? "");
  
  // satelliteInfo only available if beacon provides a satellite UID
  const satelliteInfo = useSatelliteInfo(beaconInfo.satelliteUID ?? "");

  return (
    <main>
      <SummaryRow
        beaconInfo={beaconInfo}
        telemetry={healthTelemetry}
        messages={messageStream}
        satelliteInfo={satelliteInfo}
      />
      <HealthRow telemetry={healthTelemetry}/>
      <OrientationRow telemetry={orientationTelemetry}/>
    </main>
  );
}
