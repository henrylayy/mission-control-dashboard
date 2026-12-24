import { PageHeader } from "./components/pageHeader/PageHeader";
import { StatusHeader } from "./pages/dashboard/statusHeader/StatusHeader";
import { SummaryRow } from "./pages/dashboard/summary/SummaryRow";
import { HealthRow } from "./pages/dashboard/health/HealthRow";
import { OrientationRow } from "./pages/dashboard/orientation/OrientationRow";
import { useStatusTelemetry, useOrientationTelemetry, useHealthTelemetry } from "./hooks/useTelemetry";
import { MessageStreamCard } from "./pages/dashboard/messageStream/MessageStreamCard";
import { useMessage } from "./hooks/useMessage";

function App() {
  const statusTelemetry = useStatusTelemetry();

  const testCards = [
    { label: "Overall Status", value: "SAFE", desc: "3 issues require attention" },
    { label: "Active Alerts", value: 3, desc: "3 active alerts" },
    { label: "Messages in Transit", value: 5, desc: "5 messsages transittng" },
    { label: "Data State", value: "FRESH", desc: "Current dashboard information is up-to-date" },
  ];

  const healthTelemetry = useHealthTelemetry();
  const orientationTelemetry = useOrientationTelemetry();
  const messageStream = useMessage(statusTelemetry.beaconName);

  return (
    <main>
      <PageHeader/>
      <StatusHeader {...statusTelemetry} />
      <SummaryRow cards={testCards}/>
      <HealthRow telemetry={healthTelemetry}/>
      <OrientationRow telemetry={orientationTelemetry}/>
      <MessageStreamCard messages={messageStream}></MessageStreamCard>
    </main>
  );
}

export default App;
