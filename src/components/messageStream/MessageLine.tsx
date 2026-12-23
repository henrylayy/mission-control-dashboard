import "./MessageLine.css";

// NOTE : segregate the logic for segmented bar for reuse
export function MessageLine() {
  return (
    <div className="messageLine">
      <p className="messageLineID">msg_id_123</p>
      <p className="messageLineDir">Upstream</p>
      <div className="progressBar">
        <div className="segmented-bar" data-progress={3}>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
          <div className="segment"></div>
        </div>
      </div>
      <p className="messageLineState">Killed</p>
    </div>
  );
}