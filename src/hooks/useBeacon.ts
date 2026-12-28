import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { queryBeaconList, queryBeaconInfo, type BeaconInfo, type RawBeaconInfo, type BeaconList, type RawBeaconList } from "../api/queries";

export function useBeaconList() {
  const [bList, setBList] = useState<BeaconList[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data = (await queryBeaconList(token)) as RawBeaconList;
        console.log("Beacon List:", data);
        setBList(data.beacon);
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

  const beaconUidList = bList.map((b) => ({
    uid: b?.uid ?? null,
    alias: b?.alias ?? null
  }));
  
  return beaconUidList;
}

export function useBeaconInfo(beaconUID: string) {
  const [bInfo, setBInfo] = useState<BeaconInfo | null>(null);

  useEffect(() => {
    if (!beaconUID) return;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data: RawBeaconInfo = (await queryBeaconInfo(token, beaconUID)) as RawBeaconInfo;
        console.log("Selected Beacon:", data);
        setBInfo(data.beacon[0]);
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
  }, [beaconUID]);

  const beaconInfo = {
    uid: bInfo?.uid ?? null,
    alias: bInfo?.alias ?? null,
    satelliteUID: bInfo?.satellite_uid ?? null,
    beaconType: bInfo?.beacon_type ?? null,
    sendMode: bInfo?.send_mode ?? null
  };

  return beaconInfo;
}
