import { gqlSubscribe } from "./graphql";

// SUBSCRIPTION : STATUS TELEMETRY

// return value of 'telemetry' variable 
export type StatusTelemetry = {
  alias: string,
  status: string,
  last_seen_at: string,
  updated_at: number
}

// raw value given by the API
type RawStatusTelemetry = {
  beacon: StatusTelemetry[];
}

const WATCH_STATUS_TELEMETRY = `
  subscription WatchStatusTelemetry($beaconUid: uuid!) {
    beacon(
      where: { uid: { _eq: $beaconUid } }
    ) {
      alias
      status
      last_seen_at
      updated_at
    }
  }
`;

export function subscribeToStatusTelemetry(token: string, onData: (data: RawStatusTelemetry) => void, beaconUid: string) {
  return gqlSubscribe(token, WATCH_STATUS_TELEMETRY, onData, { beaconUid });
}

// SUBSCRIPTION : HEALTH TELEMETRY
export type HealthTelemetry = {
  battery_charging: boolean,
  battery_remaining: number,
  temperature: number,
  latency: number,
  signal_quality: number
}

type RawHealthTelemetry = {
  beacon_telemetry_message: HealthTelemetry[];
}

const WATCH_HEALTH_TELEMETRY = `
  subscription WatchOrientationTelemetry($beaconUid: uuid!) {
    beacon_telemetry_message(
      limit: 5
      order_by: { created_at: desc }
      where: { beacon_uid: { _eq: $beaconUid } }
    ) {
      battery_charging
      battery_remaining
      temperature
      latency
      signal_quality
    }
  }
`;

export function subscribeToHealthTelemetry(token: string, onData: (data: RawHealthTelemetry) => void, beaconUid: string) {
  return gqlSubscribe(token, WATCH_HEALTH_TELEMETRY, onData, { beaconUid });
}

// SUBSCRIPTION : ORIENTATION TELEMETRY 
export type OrientationTelemetry = {
  location_longitude: number,
  location_latitude: number,
  location_altitude: number,
  location_timestamp: string,
  imu_acc_x: number,
  imu_acc_y: number,
  imu_acc_z: number,
  imu_rot_x: number,
  imu_rot_y: number,
  imu_rot_z: number,
  orientation_x: number,
  orientation_y: number,
  location_precision: number,
  imu_acc_precision: number,
  imu_rot_precision: number,
  orientation_precision: number,
  firmware_version: string,
  crc_verified: boolean
}

type RawOrientationTelemetry = {
  beacon_telemetry_message: OrientationTelemetry[];
}

const WATCH_ORIENTATION_TELEMETRY = `
  subscription WatchOrientationTelemetry($beaconUid: uuid!) {
    beacon_telemetry_message(
      limit: 5
      order_by: { created_at: desc }
      where: { beacon_uid: { _eq: $beaconUid } }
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

export function subscribeToOrientationTelemetry(token: string, onData: (data: RawOrientationTelemetry) => void, beaconUid: string) {
  return gqlSubscribe(token, WATCH_ORIENTATION_TELEMETRY, onData, { beaconUid });
}

// SUBSCRIPTION : MESSAGES
export type Message = {
  uid: string,
  custom_id: number,
  direction: string,
  killed: boolean,
  current_node: string
}

export type RawMessages = {
  message: Message[]
}

const WATCH_MESSAGES = `
  subscription WatchMessages($beaconAlias: String!) {
    message(
      limit: 10
      order_by: { created_at: desc }
      where: { direction: { _in: [downstream, upstream] }, beacon: { alias: { _eq: $beaconAlias } } }
    ) {
      uid
      custom_id
      direction
      killed
      current_node
    }
  }
`;

export function subscribeToMessages(token: string, onData: (data: RawMessages) => void, beaconAlias: string) {
  return gqlSubscribe(token, WATCH_MESSAGES, onData, { beaconAlias });
}
