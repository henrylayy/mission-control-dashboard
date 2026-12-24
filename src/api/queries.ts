import { gqlFetch } from "./graphql";

const FETCH_SATELLITE_INFO = `
  query FetchSatelliteInfo {
    satellite() {
      name
      orbit_p_missionDuration
      satcat_id
      status
    }
  }
`;

export function querySatelliteInfo(token: string) {
  return gqlFetch(token, FETCH_SATELLITE_INFO);
}