import "./SendMessageCard.css";

export function SendMessageCard() {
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
        />
        <button>Send</button>
      </div>
    </div>
  );
}