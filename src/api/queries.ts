import { gqlFetch } from "./graphql";

export type BeaconSelect = {
  uid: string,
  alias: string
}

export type RawBeaconSelect = {
  beacon: BeaconSelect[]
}

const FETCH_BEACON_SELECT = `
  query FetchBeaconSelect {
    beacon {
      uid
      alias
    }
  }
`;

export function queryBeaconSelect(token: string) {
  return gqlFetch(token, FETCH_BEACON_SELECT);
}

// QUERY : SINGULAR BEACON INFO
export type BeaconInfo = {
  uid: string,
  alias: string,
  satellite_uid: string | null,
  beacon_type: string,
  send_mode: string
}

export type RawBeaconInfo = {
  beacon: BeaconInfo[]
}

const FETCH_BEACON_INFO = `
  query FetchBeaconInfo($beaconUid: uuid!) {
    beacon(
      where: { uid: { _eq: $beaconUid } }
    ) {
      uid
      alias
      satellite_uid
      
      # Beacon Info Card Fields
      beacon_type
      send_mode
    }
  }
`;

export function queryBeaconInfo(token: string, beaconUid: string) {
  return gqlFetch(token, FETCH_BEACON_INFO, { beaconUid });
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
