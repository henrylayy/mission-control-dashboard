// Summary Card of dashboard

import "./SummaryCard.css";

export type SummaryCardComp = {
  label: string,
  value: string | number,
  desc: string
}

export function SummaryCard({ label, value, desc } : SummaryCardComp) {
  return (
    <div className="summaryCard">
      <h1 className="summaryCardLabel">{label}</h1>
      <div className="summaryCardValue">{value}</div>
      <p className="summaryCardDesc">{desc}</p>
    </div>
  );
}
