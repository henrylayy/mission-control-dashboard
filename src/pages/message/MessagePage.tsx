import { SendMessageCard } from "./sendMessage/SendMessageCard";
import { MessageStreamCard } from "./messageStream/MessageStreamCard";
import type { MessageLineComp } from "./messageStream/MessageStreamLine";

export type MessagePageComp = {
  beaconUID: string,
  messageStream: MessageLineComp[] | undefined
}

export function MessagePage({ beaconUID, messageStream }: MessagePageComp) {
  return (
    <div className="messagePage">
      <SendMessageCard beaconUID={beaconUID}/>
      <MessageStreamCard messages={messageStream}/>
    </div>
  );
}
