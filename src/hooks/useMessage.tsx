import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { subscribeToMessages } from "../api/subscriptions";

// Reruns when beaconAlias has changed
export function useMessages(beaconAlias: string) {
  const [telemetry, setTelemetry] = useState<any>();

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToMessages(token, (data) => {
          console.log("Messages data:", data);
          setTelemetry(data.message[0]);
        }, beaconAlias
      );
      } catch (err) {
        if (!cancelled) {
          console.error("Authentication failed:", err);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [beaconAlias]);

  const messages = {
    messageID: telemetry?.custom_id ?? null,
    direction: telemetry?.direction ?? null,
    killed: telemetry?.killed ?? null,
    currentNode: telemetry?.current_node ?? null
  };

  return messages;
}
