import { gqlFetch } from "./graphql";

// QUERY : BEACON INFO
export type BeaconInfo = {
  uid: string,
  alias: string,
  satellite_uid: string | null,
  beacon_type: string,
  send_mode: string,
  imei: string
}

export type RawBeaconInfo = {
  beacon: BeaconInfo[]
}

const FETCH_BEACON_INFO = `
  query FetchBeaconInfo {
    beacon(
      where: { uid: { _eq: "985141ba-f0f6-44bd-81ff-31a91fdf1925" } }
    ) {
      uid
      alias
      satellite_uid
      
      # Beacon Info Card Fields
      beacon_type
      send_mode
      imei
    }
  }
`;

export function queryBeaconInfo(token: string) {
  return gqlFetch(token, FETCH_BEACON_INFO);
}

// QUERY : SATELLITE INFO
export type SatelliteInfo = {
  name: string,
  orbit_p_missionDuration: number | null,
  satcat_id: number,
  status: string
}

export type RawSatelliteInfo = {
  satellite: SatelliteInfo[]
}

const FETCH_SATELLITE_INFO = `
  query FetchSatelliteInfo($satelliteUid: uuid!) {
    satellite(
      limit: 5
      where: { uid: { _eq: $satelliteUid } }
    ) {
      name
      orbit_p_missionDuration
      satcat_id
      status
    }
  }
`;

export function querySatelliteInfo(token: string, satelliteUid: string) {
  return gqlFetch(token, FETCH_SATELLITE_INFO, { satelliteUid });
}