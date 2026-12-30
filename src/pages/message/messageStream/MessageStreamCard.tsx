import { MessageLine, type MessageLineComp } from "./MessageStreamLine";
import "./MessageStreamCard.css";

export type MessagesCollection= {
  messages: MessageLineComp[] | undefined
}

export function MessageStreamCard({ messages }: MessagesCollection) {
  return (
    <div className="baseCard messageStreamCard">
      <h1>Message Stream</h1>
      <p className="messageStreamCardDesc">
        Obtains the beacon's 10 most recent messages.
        Upstream message/s start and load from the left.
        Downstream message/s start and load from the right.
      </p>
      <div className="messageStreamCardHeadings">
        <p>Customer Message ID</p>
        <p>Direction</p>
        <p>Mission Control</p>
        <p>ANT61 Cloud</p>
        <p>Relay Ground</p>
        <p>Relay Constell.</p>
        <p>Beacon</p>
        <p>OBC</p>
        <p>State</p>
      </div>
      <hr className="messageStreamCardHR"/>
      <div className="messageStreamCardLines">
        {messages?.map((msg: MessageLineComp) => (
          <MessageLine
            key={msg.messageUID}
            messageID={msg.messageID}
            direction={msg.direction}
            killed={msg.killed}
            currentNode={msg.currentNode}
          ></MessageLine>
        ))}
      </div>
    </div>
  );
}
