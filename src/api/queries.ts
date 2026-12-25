import { gqlFetch } from "./graphql";

const FETCH_BEACON_INFO = `
  query FetchBeaconInfo {
    beacon(
      where: { uid: { _eq: "985141ba-f0f6-44bd-81ff-31a91fdf1925" } }
    ) {
      uid
      alias
      beacon_type
      satellite_uid
    }
  }
`;

export function queryBeaconInfo(token: string) {
  return gqlFetch(token, FETCH_BEACON_INFO);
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