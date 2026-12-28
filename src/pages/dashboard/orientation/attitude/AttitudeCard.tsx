import { formatCRCState } from "../../../../helpers/telemetryStateHelper";
import "./AttitudeCard.css";

export type AttitudeCardComp = {
  acceleration: {
    x: number | null,
    y: number | null,
    z: number | null
  },
  rotation: {
    x: number | null,
    y: number | null,
    z: number | null
  },
  orientation: {
    x: number | null,
    y: number | null
  },
  precision: {
    acceleration: number | null,
    rotation: number | null,
    orientation: number | null
  },
  firmware: string | null,
  crc_state: boolean | null
}

export function AttitudeCard({ acceleration, rotation, orientation, precision, firmware, crc_state } : AttitudeCardComp
) {
  const formattedCRCState = formatCRCState(crc_state);

  // the '/ {" "} adds whitespace as line continues OR becomes really long line
  return (
    <div className="baseCard attitudeCard">
      <h1>Attitude</h1>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Acceleration X/Y/Z (g)</p>
        <p className="p2">
          {acceleration.x === null ? "--" : acceleration.x} / {" "} 
          {acceleration.y === null ? "--" : acceleration.y} / {" "}
          {acceleration.z === null ? "--" : acceleration.z} {" "}
          <span className="precision"> 
            (± {precision.acceleration === null ? "--" : precision.acceleration})
          </span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Rotation X/Y/Z (DPS)</p>
        <p className="p2">
          {rotation.x === null ? "--" : rotation.x} / {" "} 
          {rotation.y === null ? "--" : rotation.y} / {" "}
          {rotation.z === null ? "--" : rotation.z} {" "}
          <span className="precision"> 
            (± {precision.rotation === null ? "--" : precision.rotation})
          </span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Orientation X/Y (°)</p>
        <p className="p2">
          {orientation.x === null ? "--" : orientation.x.toFixed(3)} / {" "} 
          {orientation.y === null ? "--" : orientation.y.toFixed(3)} {" "}
          <span className="precision"> 
            (± {precision.orientation === null ? "--" : precision.orientation})
          </span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Firmware Version</p>
        <p className="p2">{firmware === null ? "N/A" : firmware}</p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">CRC Status</p>
        <p className={`verifyBox ${formattedCRCState.stateColour}`}>{formattedCRCState.state}</p>
      </div>
    </div>
  );
}
