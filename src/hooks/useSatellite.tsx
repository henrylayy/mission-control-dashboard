import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { querySatelliteInfo } from "../api/queries";

export function useSatelliteInfo() {
  const [satInfo, setSatInfo] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data = querySatelliteInfo(token);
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
  }, []);

  const satelliteInfo = {
    name: satInfo?.name ?? null,
    missionDuration: satInfo?.orbit_p_missionDuration ?? null,
    satcatID: satInfo?.satcat_id ?? null,
    status: satInfo?.status ?? null
  };

  return satelliteInfo;
}
