import { PageHeader } from "./components/pageHeader/PageHeader";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { SummaryRow } from "./components/summary/SummaryRow";
import { HealthRow } from "./components/health/HealthRow";
import { CoordinateCard } from "./components/orientation/coordinate/CoordinateCard";
import { AttitudeCard } from "./components/orientation/attitude/AttitudeCard";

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

  const testTelemetry = {
    charging: false,
    batteryPercent: 67,
    temperatureDeg: 21,
    latencyTime: 420,
    signalTime: 7
  }

  return (
    <main>
      <PageHeader/>
      <StatusHeader {...testStatusHeaderComp} />
      <SummaryRow cards={testCards}/>
      <HealthRow telemetry={testTelemetry}/>
      <CoordinateCard latitude={1} longitude={2} altitude={3} precision={4} timestamp={"01/10/2026"}/>
      <AttitudeCard 
        acceleration={{x: 11.11, y: 22.22, z: 33.33}} 
        rotation={{x: 11.11, y: 22.22, z: 33.33}}
        orientation={{x: 11.11, y: 22.22}}
        precision={{acceleration: 9.99, rotation: 9.99, orientation: 9.99}}
        firmware={"1.00.00"}
        crc_state={true}
      />
    </main>
  );
}

export default App;