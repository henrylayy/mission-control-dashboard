import { SendMessageCard } from "./sendMessage/SendMessageCard";
import { MessageStreamCard } from "../dashboard/messageStream/MessageStreamCard";
import type { MessageLineComp } from "../dashboard/messageStream/MessageStreamLine";

type MessagePageComp = {
  messageStream: MessageLineComp[] | undefined
}

export function MessagePage({ messageStream }: MessagePageComp) {
  return (
    <div className="messagePage">
      <SendMessageCard/>
      <MessageStreamCard messages={messageStream}/>
    </div>
  );
}