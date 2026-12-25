import { StatusHeader } from "./statusHeader/StatusHeader";
import { SummaryRow } from "./summary/SummaryRow";
import { HealthRow } from "./health/HealthRow";
import { OrientationRow } from "./orientation/OrientationRow";
import { MessageStreamCard } from "./messageStream/MessageStreamCard";
import { useStatusTelemetry, useOrientationTelemetry, useHealthTelemetry } from "../../hooks/useTelemetry";
import { useMessage } from "../../hooks/useMessage";
import { useSatelliteInfo } from "../../hooks/useSatellite";
import { useBeaconInfo } from "../../hooks/useBeacon";

export function Dashboard() {
  const beaconInfo = useBeaconInfo();

  const statusTelemetry = useStatusTelemetry(beaconInfo.uid);
  const healthTelemetry = useHealthTelemetry(beaconInfo.uid);
  const orientationTelemetry = useOrientationTelemetry(beaconInfo.uid);
  const messageStream = useMessage(statusTelemetry.beaconName);
  
  // satelliteInfo only available if beacon provides a satellite UID
  const satelliteInfo = useSatelliteInfo(beaconInfo.satelliteUID);

  return (
    <main>
      <StatusHeader {...statusTelemetry}/>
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