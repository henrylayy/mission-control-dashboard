import { gqlSubscribe } from "./graphql";

// Subscribe to new beacon telemetry
const WATCH_ORIENTATION_TELEMETRY = `
  subscription WatchOrientationTelemetry {
    beacon_telemetry_message(
      limit: 5
      order_by: { created_at: desc }
      where: { beacon_uid: { _eq: "985141ba-f0f6-44bd-81ff-31a91fdf1925" } }
    ) {
      location_longitude
      location_latitude
      location_altitude
      location_timestamp
      imu_acc_x
      imu_acc_y
      imu_acc_z
      imu_rot_x
      imu_rot_y
      imu_rot_z
      orientation_x
      orientation_y
      location_precision 
      imu_acc_precision
      imu_rot_precision
      orientation_precision
      firmware_version
      crc_verified
    }
  }
`;

export function subscribeToOrientationTelemetry(token: string, onData: (data: any) => void) {
  return gqlSubscribe(token, WATCH_ORIENTATION_TELEMETRY, onData);
}

// Subscribe to task results
const WATCH_TASK_RESULTS = `
  subscription WatchTaskResults($beaconAlias: String!) {
  task_result(
    limit: 5
    order_by: { created_at: desc }
    where: { task_result_beacon: { alias: { _eq: $beaconAlias } } }
  ) {
    uid
    created_at
    operation_ID
    payload_length
    payload_crc
    payload
    error_description
    task_type
  }
}
`;

export function subscribeToResults(token: string, onData: (data: any) => void, beaconAlias: string,) {
  return gqlSubscribe(token, WATCH_TASK_RESULTS, onData, { beaconAlias });
}
