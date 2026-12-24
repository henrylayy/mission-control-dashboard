import { StatusHeader } from "./statusHeader/StatusHeader";
import { SummaryRow } from "./summary/SummaryRow";
import { HealthRow } from "./health/HealthRow";
import { OrientationRow } from "./orientation/OrientationRow";
import { useStatusTelemetry, useOrientationTelemetry, useHealthTelemetry } from "../../hooks/useTelemetry";
import { MessageStreamCard } from "./messageStream/MessageStreamCard";
import { useMessage } from "../../hooks/useMessage";

export function Dashboard() {
  const statusTelemetry = useStatusTelemetry();

  const testCards = [
    { label: "Overall Status", value: "SAFE", desc: "3 issues require attention" },
    { label: "Satellite Trajectory", value: "ON TRACK", desc: "Current dashboard information is up-to-date" },
    { label: "Active Alerts", value: 3, desc: "3 active alerts" },
    { label: "Messages in Transit", value: 5, desc: "5 messsages transittng" },
  ];

  const healthTelemetry = useHealthTelemetry();
  const orientationTelemetry = useOrientationTelemetry();
  const messageStream = useMessage(statusTelemetry.beaconName);

  return (
    <main>
      <StatusHeader {...statusTelemetry} />
      <SummaryRow cards={testCards}/>
      <HealthRow telemetry={healthTelemetry}/>
      <OrientationRow telemetry={orientationTelemetry}/>
      <MessageStreamCard messages={messageStream}></MessageStreamCard>
    </main>
  );
}