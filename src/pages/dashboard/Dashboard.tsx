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
  // Beacon Information needed for other components
  const beaconInfo = useBeaconInfo();
  const uid = beaconInfo?.uid ?? "";
  const satelliteUID = beaconInfo?.satelliteUID ?? "";

  const statusTelemetry = useStatusTelemetry(uid);
  const healthTelemetry = useHealthTelemetry(uid);
  const orientationTelemetry = useOrientationTelemetry(uid);
  const messageStream = useMessage(statusTelemetry.beaconName);
  
  // satelliteInfo only available if beacon provides a satellite UID
  const satelliteInfo = useSatelliteInfo(satelliteUID);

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