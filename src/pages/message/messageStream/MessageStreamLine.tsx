import { formatMessageState } from "../../../helpers/telemetryStateHelper";
import "./MessageStreamLine.css";

export type MessageLineComp = {
  messageUID?: string,
  messageID: number,
  direction: string,
  killed: boolean,
  currentNode: string
}

export function MessageLine({ messageID, direction, killed, currentNode }: MessageLineComp) {
  const progressBarPos = nodeBarPosition(currentNode, direction);
  const formattedMessageState = formatMessageState(direction, killed, currentNode);

  return (
    <div className="messageLine">
      <p className="messageLineID">{messageID}</p>
      <p className="messageLineDir">{direction}</p>
      <div className="messageBar">
        <div className="segmented-bar" data-state={formattedMessageState.state} data-direction={direction} data-progress={progressBarPos}>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
        </div>
      </div>
      <p className={`messageLineState ${formattedMessageState.stateColour}`}>{formattedMessageState.state}</p>
    </div>
  );
}

// HELPER FUNCTION : determines what part of the progress bar is coloured
function nodeBarPosition(currentNode: string, direction: string): number {
  let nodePos = 0;

  // starts off as 'upstream' values
  if (currentNode === "mission_control") {
    nodePos = 1;
  } else if (currentNode === "ant61_cloud") {
    nodePos = 2;
  } else if (currentNode === "relay_ground_station") {
    nodePos = 3;
  } else if (currentNode === "relay_constellation") {
    nodePos = 4;
  } else if (currentNode === "beacon") {
    nodePos = 5;
  } else if (currentNode === "obc") {
    nodePos = 6;
  }

  // changes value if 'downstream'
  if (direction === "downstream") {
    nodePos = 7 - nodePos;
  }

  return nodePos;
}
