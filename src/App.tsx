import { PageHeader } from "./components/pageHeader/PageHeader";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { SummaryRow } from "./components/summary/SummaryRow";
import { HealthRow } from "./components/health/HealthRow";
import { OrientationRow } from "./components/orientation/OrientationRow";
import { useEffect, useState } from "react";
import { fetchJWT } from "./api/auth";
import { subscribeToTelemetry } from "./api/subscriptions";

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

  const [telemetry, setTelemetry] = useState<any>(null); 

  useEffect(() => {
    let stop: (() => void) | undefined;

    async function load() {
      try {
        const { token } = await fetchJWT();
        stop = subscribeToTelemetry(token, (data) => {
          console.log("Telemetry data:", data);
          setTelemetry(data.beacon_telemetry_message[0]);
        }
      );
      } catch (err) {
        console.error("Authentication failed:", err);
      }
    }

    load();
    return () => stop?.();
  }, []);

  const orientationTelemetry = {
    coordinate: {
      latitude: telemetry?.location_latitude ?? 0,
      longitude: telemetry?.location_longitude ?? 0,
      altitude: telemetry?.location_altitude ?? 0,
      precision: telemetry?.location_precision ?? 0,
      timestamp: telemetry?.location_timestamp ?? "--"
    }, 
    attitude: {
      acceleration: {
        x: telemetry?.imu_acc_x ?? 0,
        y: telemetry?.imu_acc_y ?? 0,
        z: telemetry?.imu_acc_z ?? 0
      },
      rotation: {
        x: telemetry?.imu_rot_x ?? 0,
        y: telemetry?.imu_rot_y ?? 0,
        z: telemetry?.imu_rot_z ?? 0
      },
      orientation: {
        x: telemetry?.orientation_x ?? 0,
        y: telemetry?.orientation_y ?? 0
      },
      precision: {
        acceleration: telemetry?.imu_acc_precision ?? 0,
        rotation: telemetry?.imu_rot_precision ?? 0,
        orientation: telemetry?.orientation_precision ?? 0
      },
      firmware: telemetry?.firmware_version || "N/A",
      crc_state: telemetry?.crc_verified ?? false
    }
  };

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