import "./CoordinateCard.css";

// TO DO : change 'timestamp' to correct type DD/MM/YYYY
export type CoordinateCardComp = {
  latitude: number,
  longitude: number,
  altitude: number,
  precision: number,
  timestamp: string
}

export function CoordinateCard({ latitude, longitude, altitude, precision, timestamp } : CoordinateCardComp) {
  return (
    <div className="coordinateCard">
      <h1>Coordinate</h1>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Latitude</p>
        <p className="p2">{latitude.toFixed(3)} °</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Longitude</p>
        <p className="p2">{longitude.toFixed(3)} °</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Altitude</p>
        <p className="p2">{altitude} m</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Precision</p>
        <p className="p2">± {precision} mm</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Coordinate Acquired</p>
        <p className="p2">{new Date(timestamp).toLocaleString("en-AU")}</p>
      </div>
    </div>
  );
}