import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { querySatelliteInfo, type RawSatelliteInfo, type SatelliteInfo } from "../api/queries";

export type SatelliteInfoComp = {
  name: string | null;
  missionDuration: number | null;
  satcatID: number | null;
  status: string | null;
};

export function useSatelliteInfo(satelliteUID: string) {
  const [satInfo, setSatInfo] = useState<SatelliteInfo | null>(null);

  useEffect(() => {
    // satellite UID is NULL -> no satellite connected
    if (!satelliteUID) return;

    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data: RawSatelliteInfo = (await querySatelliteInfo(token, satelliteUID)) as RawSatelliteInfo;
        console.log("Satellite Info Data:", data);
        setSatInfo(data.satellite[0]);
      } catch (err) {
        if (!cancelled) {
          console.error("Authentication failed:", err);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [satelliteUID]);

  const satelliteInfo = {
    name: satInfo?.name ?? null,
    missionDuration: satInfo?.orbit_p_missionDuration ?? null,
    satcatID: satInfo?.satcat_id ?? null,
    status: satInfo?.status ?? null
  };

  return satelliteInfo;
}
