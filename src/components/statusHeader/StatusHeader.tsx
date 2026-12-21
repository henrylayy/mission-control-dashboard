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
  return (
    <div className="statusHeader">
      <div className="statusHeaderTop">
        <h1 className="statusHeaderTitle">Dashboard</h1>
        <div className="statusHeaderState">
          <span className="statusHeaderCircle"></span>
          <p> Live · updated {latestUpdate}s ago</p>
        </div>
      </div>

      <div className="statusHeaderBot">
        <p className="p1">Beacon: <i>{beaconName}</i></p>
        <p className="p2">{beaconState.toUpperCase()}</p>
        <p className="p3">
          · Last Seen {new Date(lastSeenAt).toLocaleString("en-AU")}
        </p>
      </div>
    </div>
  );
}