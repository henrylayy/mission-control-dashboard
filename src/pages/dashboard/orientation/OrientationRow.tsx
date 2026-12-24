import "./OrientationRow.css";

import { CoordinateCard, type CoordinateCardComp } from "./coordinate/CoordinateCard";
import { AttitudeCard, type AttitudeCardComp } from "./attitude/AttitudeCard";

type OrientationRowItems = {
  telemetry: {
    coordinate: CoordinateCardComp,
    attitude: AttitudeCardComp
  }
}

export function OrientationRow({ telemetry } : OrientationRowItems) {
  return (
    <div className="orientationRow">
      <CoordinateCard
        latitude={telemetry.coordinate.latitude}
        longitude={telemetry.coordinate.longitude}
        altitude={telemetry.coordinate.altitude}
        precision={telemetry.coordinate.precision}
        timestamp={telemetry.coordinate.timestamp}
      ></CoordinateCard>
      <AttitudeCard
        acceleration={telemetry.attitude.acceleration}
        rotation={telemetry.attitude.rotation}
        orientation={telemetry.attitude.orientation}
        precision={telemetry.attitude.precision}
        firmware={telemetry.attitude.firmware}
        crc_state={telemetry.attitude.crc_state}
      ></AttitudeCard>
    </div>
  );
}
