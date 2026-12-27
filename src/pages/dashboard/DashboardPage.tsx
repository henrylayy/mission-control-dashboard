import { SummaryRow } from "./summary/SummaryRow";
import { HealthRow } from "./health/HealthRow";
import { OrientationRow } from "./orientation/OrientationRow";
import { useOrientationTelemetry, useHealthTelemetry } from "../../hooks/useTelemetry";
import { useSatelliteInfo } from "../../hooks/useSatellite";
import type { MessageLineComp } from "../message/messageStream/MessageStreamLine";

type DashboardPageComp = {
  beaconUID: string,
  satelliteUID: string,
  messageStream: MessageLineComp[] | undefined
}

export function DashboardPage({ beaconUID, satelliteUID, messageStream }: DashboardPageComp) {
  const healthTelemetry = useHealthTelemetry(beaconUID);
  const orientationTelemetry = useOrientationTelemetry(beaconUID);
  
  // satelliteInfo only available if beacon provides a satellite UID
  const satelliteInfo = useSatelliteInfo(satelliteUID);

  return (
    <main>
      <SummaryRow 
        telemetry={healthTelemetry}
        messages={messageStream}
        satelliteInfo={satelliteInfo}
      />
      <HealthRow telemetry={healthTelemetry}/>
      <OrientationRow telemetry={orientationTelemetry}/>
    </main>
  );
}