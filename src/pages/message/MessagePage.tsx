import "./MessagePage.css";
import { SendMessageCard } from "./sendMessage/SendMessageCard";

export function MessagePage() {
  return (
    <div className="messagePage">
      <SendMessageCard/>
    </div>
  );
}