import "./AttitudeCard.css";
import { type ComponentStatus } from "../../../utils/stateHelpers";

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
    <div className="attitudeCard">
      <h1>Attitude</h1>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Acceleration X/Y/Z (g)</p>
        <p className="p2">{acceleration.x} / {acceleration.y} / {acceleration.z} </p>
        <p className="p3">± {precision.acceleration}</p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Rotation X/Y/Z (DPS)</p>
        <p className="p2">{rotation.x} / {rotation.y} / {rotation.z}</p>
        <p className="p3">± {precision.rotation}</p>
      </div>
      <hr/>
      <div className="attitudeCardRow">
        <p className="p1">Orientation X/Y (°)</p>
        <p className="p2">{orientation.x.toFixed(3)} / {orientation.y.toFixed(3)}</p>
        <p className="p3">± {precision.orientation}</p>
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

// HELPER FUNCTION : formats CRC state + provides colour class
// Later put into a helper to minimise DRY
function formatCRCState(crc_state: boolean | null): ComponentStatus {
  let crc = "unknown";
  if (crc_state === true) {
    crc = "verified";
  } else if (crc_state === false) {
    crc = "unverifed";
  }

  const possibleStates: Record<string, ComponentStatus> = {
    verified: { state: "VERIFIED", stateColour: "state-verified" },
    unverifed: { state: "UNVERIFIED", stateColour: "state-unverified" },
    unknown: { state: "UNKNOWN", stateColour: "state-unknown" }
  }

  return possibleStates[crc];
}
