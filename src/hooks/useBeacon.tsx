import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { queryBeaconInfo, type BeaconInfo, type RawBeaconInfo } from "../api/queries";

export function useBeaconInfo() {
  const [beacInfo, setBeacInfo] = useState<BeaconInfo | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data: RawBeaconInfo = (await queryBeaconInfo(token)) as RawBeaconInfo;
        console.log("Beacon Info Data:", data);
        setBeacInfo(data.beacon[0]);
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

  const beaconInfo = {
    uid: beacInfo?.uid,
    alias: beacInfo?.alias ?? null,
    satcatID: beacInfo?.beacon_type ?? null,
    satelliteUID: beacInfo?.satellite_uid ?? null
  };

  return beaconInfo;
}
