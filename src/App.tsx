import { useState } from "react";
import { NavigationBar } from "./components/navigationBar/NavigationBar";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { MessagePage } from "./pages/message/MessagePage";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { useBeaconInfo, useBeaconSelect } from "./hooks/useBeacon";
import { useStatusTelemetry } from "./hooks/useTelemetry";
import { useMessage } from "./hooks/useMessage";

function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedBeacon, setSelectedBeacon] = useState("");

  const beaconList = useBeaconSelect();
  const activeBeaconUID = selectedBeacon || beaconList[0]?.uid || "";

  // Beacon Information needed for Dashboard Page + Status Telemetry for Header
  const beaconInfo = useBeaconInfo(activeBeaconUID);
  const beaconAlias = beaconInfo?.alias ?? "";
  
  const statusTelemetry = useStatusTelemetry(activeBeaconUID);
  const messageStream = useMessage(beaconAlias);
  
  // Using hidden so it doesn't have to keep calling API to regenerate page
  return (
    <main>
      <NavigationBar setPage={setPage} />
      <StatusHeader 
        pageName={page === "dashboard" ? "Dashboard" : "Message"} 
        beaconList={beaconList}
        selectedBeacon={activeBeaconUID}
        setSelectedBeacon={setSelectedBeacon}
        {...statusTelemetry}
      />

      <div hidden={page === "message"}>
        <DashboardPage beaconInfo={beaconInfo} messageStream={messageStream}/>
      </div>
      <div hidden={page === "dashboard"}>
        <MessagePage beaconUID={activeBeaconUID} messageStream={messageStream}/>
      </div>
    </main>
  );
}

export default App;
