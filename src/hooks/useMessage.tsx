import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { subscribeToMessages, type Message } from "../api/subscriptions";
 
// Reruns when beaconAlias has changed
export function useMessage(beaconAlias: string) {
  const [telemetry, setTelemetry] = useState<Message[]>();

  useEffect(() => {
    if (!beaconAlias) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToMessages(token, (data) => {
          console.log("Message data:", data);
          setTelemetry(data.message);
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

  const messages = telemetry?.map((msg: Message) => ({
    messageUID: msg.uid ?? null,
    messageID: msg.custom_id ?? null,
    direction: msg.direction ?? null,
    killed: msg.killed ?? null,
    currentNode: msg.current_node ?? null
  }));

  return messages;
}
