import { useEffect, useState } from "react";
import { formatBeaconState, connectionLabelState } from "../../utils/stateHelpers";
import "./StatusHeader.css";

type StatusHeaderComp = {
  pageName: string,
  beaconName: string,
  beaconState: string,
  lastSeenAt: string | null,
  latestUpdate: number | null
}

export function StatusHeader({ pageName, beaconName, beaconState, lastSeenAt, latestUpdate } : StatusHeaderComp) {
  const timeDiff = TimeDiffCalc(latestUpdate); 
  const [label, isConnected] = connectionLabelState(timeDiff);
  const formattedBeaconState = formatBeaconState(beaconState);

  return (
    <div className="statusHeader">
      <div className="statusHeaderTop">
        <h1 className="statusHeaderTitle">{pageName}</h1>
        <div className="statusHeaderState">
          <span className={`statusHeaderCircle ${isConnected ? "Connected" : "Disconnected"}`}></span>
          <p>{isConnected ? `${label} · updated ${timeDiff}` : "Disconnected"}</p>
        </div>
      </div>

      <div className="statusHeaderBot">
        <p className="p1">Beacon: <i>{beaconName}</i></p>
        <p className={`p2 ${formattedBeaconState.stateColour}`}>{formattedBeaconState.state}</p>
        <p className="p3">{lastSeenAt ? `· Last Seen ${new Date(lastSeenAt).toLocaleString("en-AU")}` : ""}</p>
      </div>
    </div>
  );
}

// HELPER FUNCTION : Calculates time difference of latestUpdate to current time
function TimeDiffCalc(latestUpdate: number | null): string {
  const [now, setNow] = useState(() => Date.now());

  // ticks on every second (1000ms)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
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