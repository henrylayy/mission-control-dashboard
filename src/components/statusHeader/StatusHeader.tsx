import { useEffect, useState } from "react";
import "./StatusHeader.css";

// TO ADD : API time + variable
type StatusHeaderComp = {
  beaconName: string,
  beaconState: string,
  lastSeenAt: string,
  latestUpdate: number
}

// TO ADD : logic to find time difference for 'latestUpdate' + determining if mins/sec
export function StatusHeader({ beaconName, beaconState, lastSeenAt, latestUpdate } : StatusHeaderComp) {
  const timeDiff = timeDiffCalc(latestUpdate); 
  let label = "Disconnected";
  let isConnected = false;
  if (timeDiff !== "--") {
    label = "Connected";
    isConnected = true;
  }

  const formattedBeaconState = formatBeaconState(beaconState);
  const validSeenDate = validDateCheck(lastSeenAt);

  return (
    <div className="statusHeader">
      <div className="statusHeaderTop">
        <h1 className="statusHeaderTitle">Dashboard</h1>
        <div className="statusHeaderState">
          <span className={`statusHeaderCircle ${isConnected ? "Connected" : "Disconnected"}`}></span>
          <p>{isConnected ? `${label} · updated ${timeDiff}` : "Disconnected"}</p>
        </div>
      </div>

      <div className="statusHeaderBot">
        <p className="p1">Beacon: <i>{beaconName}</i></p>
        <p className={`p2 ${formattedBeaconState.stateColour}`}>{formattedBeaconState.state}</p>
        <p className="p3">{validSeenDate ? `· Last Seen ${new Date(lastSeenAt).toLocaleString("en-AU")}` : ""}</p>
      </div>
    </div>
  );
}

// HELPER FUNCTION : Calculates time difference of latestUpdate to current time
function timeDiffCalc(latestUpdate: number): string {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);   // tick every second
    return () => clearInterval(id);                           // stop the timer on cleanup
  }, []);

  let timeDiff: string | number | null = latestUpdate
    ? Math.floor((now - new Date(latestUpdate).getTime()) / 1000)
    : null;

  // timeDiff is in seconds
  if (timeDiff === null) {
    timeDiff = "--";
  } else if (timeDiff < 60) {
    timeDiff = `${timeDiff}s ago`;
  } else if (timeDiff >= 60 && timeDiff < 3600) {
    timeDiff = `${Math.floor(timeDiff / 60)} m ago`;
  } else if (timeDiff >= 3600 && timeDiff < 86400) {
    timeDiff = `${Math.floor(timeDiff / 3600)} hrs ago`
  } else {
    timeDiff = `${Math.floor(timeDiff / 86400)} days ago`
  }

  return timeDiff;
}

// HELPER TYPE + FUNCTION : formats beacon state string passed in + provides colour class
type beaconState = {
  state: string,
  stateColour: string
}

function formatBeaconState(beaconState: string) : beaconState {
  const possibleStates: Record<string, beaconState> = {
    activated: { state: "ACTIVATED", stateColour: "state-activated"},
    deactivated: { state: "DEACTIVATED", stateColour: "state-deactivated"},
    not_activated: { state: "NOT ACTIVATED", stateColour: "state-not-activated" },
    unknown: { state: "UNKNOWN", stateColour: "state-unknown" }
  };

  return possibleStates[beaconState];
}

// HELPER FUNCTION : checks if date is not null (backend will always provide a string)
function validDateCheck(lastSeenAt: string | null): boolean {
  if (!lastSeenAt) return false;
  return true;
}

