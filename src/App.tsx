import { PageHeader } from "./components/pageHeader/PageHeader";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { SummaryRow } from "./components/summary/SummaryRow";
import { HealthRow } from "./components/health/HealthRow";
import { OrientationRow } from "./components/orientation/OrientationRow";
import { useEffect, useState } from "react";
import { fetchJWT } from "./api/auth";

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

  const testOrientationTelemetry = {
    coordinate: {
      latitude: 11.11,
      longitude: 22.22,
      altitude: 33.33,
      precision: 44.44,
      timestamp: "01/10/2026"
    }, 
    attitude: {
      acceleration: {x: 11.11, y: 22.22, z: 33.33},
      rotation: {x: 11.11, y: 22.22, z: 33.33},
      orientation: {x: 11.11, y: 22.22},
      precision: {acceleration: 9.99, rotation: 9.99, orientation: 9.99},
      firmware: "1.00.00",
      crc_state: true
    }
  }

  const [ token, setToken ] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const jwt = await fetchJWT();

      } catch {
        throw new Error("Authentication failed");
      }
    }

    load();
  }, []);

  return (
    <main>
      <PageHeader/>
      <StatusHeader {...testStatusHeaderComp} />
      <SummaryRow cards={testCards}/>
      <HealthRow telemetry={testHealthTelemetry}/>
      <OrientationRow telemetry={testOrientationTelemetry}/>
    </main>
  );
}

export default App;