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
    uid: beacInfo?.uid ?? null,
    alias: beacInfo?.alias ?? null,
    satelliteUID: beacInfo?.satellite_uid ?? null,
    beaconType: beacInfo?.beacon_type ?? null,
    sendMode: beacInfo?.send_mode ?? null,
    imei: beacInfo?.imei ?? null
  };

  return beaconInfo;
}
