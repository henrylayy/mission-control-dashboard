import { SummaryCard, type SummaryCardComp } from "./SummaryCard";
import "./SummaryRow.css";

type SummaryRowItems = {
  cards: SummaryCardComp[];
}

export function SummaryRow({ cards } : SummaryRowItems) {
  return (
    <div className="summaryRow">
      <SummaryCard {...cards[0]} />
      <SummaryCard {...cards[1]} />
      <SummaryCard {...cards[2]} />
      <SummaryCard {...cards[3]} />
    </div>
  );
}
