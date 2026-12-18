import "./StatusHeader.css";

// TO ADD : API time + variable
type StatusHeaderComp = {
  satelliteName: string,
  satelliteState: string,
  satcatID: number,
  beaconName: string,
  latestUpdate: number
}

// TO ADD : logic to find time difference for 'latestUpdate' + determining if mins/sec
export function StatusHeader({ satelliteName, satelliteState, satcatID, beaconName, latestUpdate } : StatusHeaderComp) {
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
        <p className="p1">Satellite: {satelliteName}</p>
        <p className="p2">{satelliteState}</p>
        <p className="p3">
          SATCAT ID: {satcatID} · Beacon {beaconName} · Last Seen 67/67/6767
        </p>
      </div>
    </div>
  );
}