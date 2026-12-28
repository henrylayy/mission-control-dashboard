import { formatCRCState } from "../../../../helpers/telemetryStateHelper";
import "./AttitudeCard.css";

export type AttitudeCardComp = {
  acceleration: {
    x: number,
    y: number,
    z: number
  },
  rotation: {
    x: number,
    y: number,
    z: number
  },
  orientation: {
    x: number,
    y: number
  },
  precision: {
    acceleration: number,
    rotation: number,
    orientation: number
  },
  firmware: string,
  crc_state: boolean | null
}

export function AttitudeCard({ acceleration, rotation, orientation, precision, firmware, crc_state } : AttitudeCardComp
) {
  const formattedCRCState = formatCRCState(crc_state);

  return (
    <div className="baseCard attitudeCard">
      <h1>Attitude</h1>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Acceleration X/Y/Z (g)</p>
        <p className="p2">
          {acceleration.x} / {acceleration.y} / {acceleration.z} 
          <span className="precision"> (± {precision.acceleration})</span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Rotation X/Y/Z (DPS)</p>
        <p className="p2">
          {rotation.x} / {rotation.y} / {rotation.z}
          <span className="precision"> (± {precision.rotation})</span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Orientation X/Y (°)</p>
        <p className="p2">
          {orientation.x.toFixed(3)} / {orientation.y.toFixed(3)}
          <span className="precision"> (± {precision.orientation})</span>
        </p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Firmware Version</p>
        <p className="p2">{firmware}</p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">CRC Status</p>
        <p className={`verifyBox ${formattedCRCState.stateColour}`}>{formattedCRCState.state}</p>
      </div>
    </div>
  );
}
