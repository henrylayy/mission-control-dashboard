import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { mutateMessageString, type RawSendMessage, type SendMessage } from "../api/mutations";

export function useSendMessage() {
  const [message, setMessage] = useState<SendMessage | null>(null);

  useEffect(() => {
    if (!message) return;

    // timer for 5s, this helps with the text response when message sends
    const timer = setTimeout(() => {
      setMessage(null);
    }, 5000)

    return () => clearTimeout(timer);
  }, [message]);

  async function sendMessage(payloadStr: string, beaconUID: string) {
    // UI requires minimum 1 character
    if (payloadStr === "") return;

    try {
      const { token } = await fetchJWT();
      const data = (await mutateMessageString(token, payloadStr, beaconUID)) as RawSendMessage;
      console.log("Sent Message response:", data);

      // null case would hit useEffect and do nothing
      setMessage(data?.insert_message?.returning?.[0] ?? null);
    } catch (err) {
      console.error("Authentication failed:", err);
    }
  }

  return { message, sendMessage };
}
