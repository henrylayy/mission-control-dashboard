import "./MessageLine.css";

export type MessageLineComp = {
  messageID: number,
  direction: string,
  killed: boolean,
  currentNode: string
}

export function MessageLine({ messageID, direction, killed, currentNode }: MessageLineComp) {
  const progressBarPos = nodeBarPosition(currentNode);
  const formattedMessageState = formatMessageState(direction, killed, currentNode);

  return (
    <div className="messageLine">
      <p className="messageLineID">{messageID}</p>
      <p className="messageLineDir">{direction}</p>
      <div className="messageBar">
        <div className="segmented-bar" data-direction={direction} data-progress={progressBarPos}>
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

// HELPER TYPE + FUNCTION : formats message state + provides colour class
// NOTE : add percentage progression for each bar for future iteration
type msgState = {
  state: string,
  stateColour: string
}

function formatMessageState(direction: string, killed: boolean, currentNode: string): msgState {
  let msg: "killed" | "delivered" | "inTransit";
  if (killed === true) {
    msg = "killed";
  } else if (
    (killed === false && (direction === "upstream" && currentNode === "obc")) ||
    (killed === false && (direction === "downstream" && currentNode === "mission_control"))
  ) {
    msg = "delivered";
  } else {
    msg = "inTransit";
  }

  const possibleStates: Record<string, msgState> = {
    delivered: { state: "DELIVERED", stateColour: "state-delivered" },
    inTransit: { state: "IN TRANSIT", stateColour: "state-transiting" },
    killed: { state: "KILLED", stateColour: "state-killed" },
  }

  return possibleStates[msg];
}

// HELPER FUNCTION : determines what part of the progress bar is coloured
function nodeBarPosition(currentNode: string): number {
  if (currentNode === "mission_control") {
    return 1;
  } else if (currentNode === "ant61_cloud") {
    return 2;
  } else if (currentNode === "relay_ground_station") {
    return 3;
  } else if (currentNode === "relay_constellation") {
    return 4;
  } else if (currentNode === "beacon") {
    return 5;
  } else if (currentNode === "obc") {
    return 6;
  }

  return 0;
}
