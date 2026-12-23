import { MessageLine } from "./MessageLine";
import "./MessageStreamCard.css";

export function MessageStreamCard() {
  return (
    <div className="messageStreamCard">
      <h1>Message Stream</h1>
      <p className="messageStreamCardDesc">
        Upstream messages start and load from the left.
        Downstream message start and load from the right.
      </p>
      <div className="messageStreamCardHeadings">
        <p>Message ID</p>
        <p>Direction</p>
        <p>Mission Control</p>
        <p>ANT61 Cloud</p>
        <p>Relay Ground</p>
        <p>Relay Constell.</p>
        <p>Beacon Node</p>
        <p>OBC Node</p>
        <p>State</p>
      </div>
      <hr className="messageStreamCardHR"/>
      <div className="messageStreamCardLines">
        <MessageLine></MessageLine>
        <MessageLine></MessageLine>
        <MessageLine></MessageLine>
      </div>

    </div>
    // gap for each message line
  );
}