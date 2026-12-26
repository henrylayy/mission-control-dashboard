import { SummaryRow } from "./summary/SummaryRow";
import { HealthRow } from "./health/HealthRow";
import { OrientationRow } from "./orientation/OrientationRow";
import { MessageStreamCard } from "./messageStream/MessageStreamCard";
import { useOrientationTelemetry, useHealthTelemetry } from "../../hooks/useTelemetry";
import { useMessage } from "../../hooks/useMessage";
import { useSatelliteInfo } from "../../hooks/useSatellite";

export type DashboardPageComp = {
  beaconUID: string,
  beaconAlias: string,
  satelliteUID: string
}

export function DashboardPage({ beaconUID, beaconAlias, satelliteUID }: DashboardPageComp) {
  const healthTelemetry = useHealthTelemetry(beaconUID);
  const orientationTelemetry = useOrientationTelemetry(beaconUID);
  const messageStream = useMessage(beaconAlias);
  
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
      <MessageStreamCard messages={messageStream}></MessageStreamCard>
    </main>
  );
}