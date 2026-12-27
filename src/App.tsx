import { useState } from "react";
import { NavigationBar } from "./components/navigationBar/NavigationBar";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { MessagePage } from "./pages/message/MessagePage";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { useBeaconInfo } from "./hooks/useBeacon";
import { useStatusTelemetry } from "./hooks/useTelemetry";
import { useMessage } from "./hooks/useMessage";

function App() {
  const [page, setPage] = useState('dashboard');

  // Beacon Information needed for Dashboard Page + Status Telemetry for Header
  const beaconInfo = useBeaconInfo();
  const beaconUID = beaconInfo?.uid ?? "";
  const beaconAlias = beaconInfo?.alias ?? "";
  const satelliteUID = beaconInfo?.satelliteUID ?? "";
  const statusTelemetry = useStatusTelemetry(beaconUID);
  const messageStream = useMessage(beaconAlias);
  
  // Using hidden so it doesn't have to keep calling API to regenerate page
  return (
    <main>
      <NavigationBar setPage={setPage} />
      <StatusHeader pageName={page === "dashboard" ? "Dashboard" : "Message"} {...statusTelemetry}></StatusHeader>

      <div hidden={page === "message"}>
        <DashboardPage beaconUID={beaconUID} satelliteUID={satelliteUID} messageStream={messageStream}/>
      </div>
      <div hidden={page === "dashboard"}>
        <MessagePage beaconUID={beaconUID} messageStream={messageStream}/>
      </div>
    </main>
  );
}

export default App;
