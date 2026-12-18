import "./StatusHeader.css";

type StatusHeaderComp = {
  satelliteName: string,
  satelliteState: string,
  satcatID: number,
  beaconName: string,
  latestUpdate: number
}

// TO ADD : API time
// TO ADD : logic to find time difference for 'latestUpdate' + determining if mins/sec
export function StatusHeader({ satelliteName, satelliteState, satcatID, beaconName, latestUpdate } : StatusHeaderComp) {
  return (
    <div className="statusHeader">
      <div className="statusHeaderText">
        <h1>Dashboard</h1>
        <p className="p1">Satellite: {satelliteName}</p>
        <p className="p2">{satelliteState}</p>
        <p className="p3">
          SATCAT ID: {satcatID} • Beacon {beaconName} • Last Seen 67/67/6767
        </p>
      </div>

      <div className="statusHeaderState">
        <div className="indicator"></div>
        <p>• last updated {latestUpdate}s ago</p>
      </div>
    </div>

  );
}