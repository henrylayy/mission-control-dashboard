import { useEffect, useState } from "react";
import { formatBeaconState, connectionLabelState } from "../../helpers/telemetryStateHelper";
import { type BeaconList } from "../../api/queries";
import "./StatusHeader.css";

type StatusHeaderComp = {
  pageName: string,
  beaconList: BeaconList[],
  selectedBeacon: string | null,
  setSelectedBeacon: (beaconUID: string) => void,
  beaconState: string | null,
  lastSeenAt: string | null,
  latestUpdate: number | null,
}

export function StatusHeader({ pageName, beaconList, selectedBeacon, setSelectedBeacon, beaconState, lastSeenAt, latestUpdate } : StatusHeaderComp) {
  const timeDiff = TimeDiffCalc(latestUpdate); 
  const [label, isConnected] = connectionLabelState(timeDiff);
  const formattedBeaconState = (beaconState === null ? formatBeaconState("unknown") : formatBeaconState(beaconState));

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
        <select
          className="beaconSelect"
          value={selectedBeacon ?? ""}
          onChange={(beacon) => setSelectedBeacon(beacon.target.value)}
        >
          {beaconList.map((beacon) => (
            <option key={beacon.uid} value={beacon.uid}>
              {beacon.alias}
            </option>
          ))}
        </select>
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