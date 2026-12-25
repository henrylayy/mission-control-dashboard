import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { querySatelliteInfo } from "../api/queries";

export function useSatelliteInfo(satelliteUID: string) {
  const [satInfo, setSatInfo] = useState<any>(null);

  useEffect(() => {
    // satellite UID is NULL -> no satellite connected
    if (!satelliteUID) {
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data = await querySatelliteInfo(token, satelliteUID);
        console.log("Satellite Info Data:", data);
        setSatInfo(data);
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
