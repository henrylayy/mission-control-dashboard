import "./CoordinateCard.css";

export type CoordinateCardComp = {
  latitude: number | null,
  longitude: number | null,
  altitude: number | null,
  precision: number | null,
  timestamp: string | null
}

export function CoordinateCard({ latitude, longitude, altitude, precision, timestamp } : CoordinateCardComp) {
  return (
    <div className="baseCard coordinateCard">
      <h1>Coordinate</h1>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Latitude</p>
        <p className="p2">{latitude === null ? "--.---" : latitude.toFixed(3)}°</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Longitude</p>
        <p className="p2">{longitude === null ? "--.---" : longitude.toFixed(3)}°</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Altitude</p>
        <p className="p2">{altitude === null ? "--" : altitude} m</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Precision</p>
        <p className="p2">± {precision === null ? "--" : precision} mm</p>
      </div>
      <hr/>
      <div className="coordinateCardRow">
        <p className="p1">Coordinate Acquired</p>
        <p className="p2">{timestamp === null ? "DD/MM/YYYY, HH:MM:SS" : new Date(timestamp).toLocaleString("en-AU")}</p>
      </div>
    </div>
  );
}
