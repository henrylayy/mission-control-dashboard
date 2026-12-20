import { PageHeader } from "./components/pageHeader/PageHeader";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { SummaryRow } from "./components/summary/SummaryRow";
import { HealthRow } from "./components/health/HealthRow";
import { OrientationRow } from "./components/orientation/OrientationRow";
import { useTelemetry } from "./hooks/useTelemetry";

function App() {
  const testStatusHeaderComp = {
    satelliteName: "SIGMA",
    satelliteState: "ACTIVE",
    satcatID: 67420,
    beaconName: "TUNG",
    latestUpdate: 2
  }

  const testCards = [
    { label: "Overall Status", value: "SAFE", desc: "3 issues require attention" },
    { label: "Active Alerts", value: 3, desc: "3 active alerts" },
    { label: "Messages in Transit", value: 5, desc: "5 messsages transittng" },
    { label: "Data State", value: "FRESH", desc: "Current dashboard information is up-to-date" },
  ];

  const testHealthTelemetry = {
    charging: false,
    batteryPercent: 67,
    temperatureDeg: 21,
    latencyTime: 420,
    signalTime: 7
  }

  const orientationTelemetry = useTelemetry();

  return (
    <main>
      <PageHeader/>
      <StatusHeader {...testStatusHeaderComp} />
      <SummaryRow cards={testCards}/>
      <HealthRow telemetry={testHealthTelemetry}/>
      <OrientationRow telemetry={orientationTelemetry}/>
    </main>
  );
}

export default App;