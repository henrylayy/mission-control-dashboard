import { useState } from "react";
import "./SendMessageCard.css";
import { useSendMessage } from "../../../hooks/useSendMessage";

type SendMessageCardComp = {
  beaconUID: string
}

export function SendMessageCard({ beaconUID } : SendMessageCardComp) {
  const [string, saveString] = useState<string>("");
  const { message, sendMessage } = useSendMessage();

  return (
    <div className="sendMessageCard">
      <h1>Send Message</h1>
      <p className="sendMessageCardDesc">
        Messages are transferred as arbitrary-length payloads.
        ( Minimum Characters : 1 )
      </p>
      <div className="inputRow">
        <input 
          type={"text"} 
          minLength={1}
          placeholder="Enter Message"
          onChange={msg => saveString(msg.target.value)}
        />
        <button
          onClick={() => sendMessage(string, beaconUID)}
        >Send</button>
        <p className="messageSendRes" hidden={!message}>
          {message ? "Message Succesfully Sent" : null}
        </p>
      </div>
    </div>
  );
}
