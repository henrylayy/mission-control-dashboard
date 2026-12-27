import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { queryBeaconSelect, queryBeaconInfo, type BeaconInfo, type RawBeaconInfo, type BeaconSelect, type RawBeaconSelect } from "../api/queries";

export function useBeaconSelect() {
  const [bSelect, setBSelect] = useState<BeaconSelect[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data = (await queryBeaconSelect(token)) as RawBeaconSelect;
        console.log("Beacon Info Data:", data);
        setBSelect(data.beacon);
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

  const beaconUidList = bSelect.map((b) => ({
    uid: b?.uid ?? "",
    alias: b?.alias ?? ""
  }));
  
  return beaconUidList;
}


// SINGULAR BEACON INFO
export function useBeaconInfo(beaconUID: string) {
  const [beacInfo, setBeacInfo] = useState<BeaconInfo | null>(null);

  useEffect(() => {
    if (!beaconUID) return;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;

        const data: RawBeaconInfo = (await queryBeaconInfo(token, beaconUID)) as RawBeaconInfo;
        console.log("Beacon List:", data);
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
  }, [beaconUID]);

  const beaconInfo = {
    uid: beacInfo?.uid ?? null,
    alias: beacInfo?.alias ?? null,
    satelliteUID: beacInfo?.satellite_uid ?? null,
    beaconType: beacInfo?.beacon_type ?? null,
    sendMode: beacInfo?.send_mode ?? null
  };

  return beaconInfo;
}
