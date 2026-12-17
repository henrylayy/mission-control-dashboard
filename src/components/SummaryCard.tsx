// Summary Card of dashboard

type SummaryCardComp = {
  label: string,
  value: string | number,
  desc: string
}

function SummaryCard({ label, value, desc } : SummaryCardComp) {
  return (
    <div className="summaryCard">
      <div className="summaryCardLabel">{label}</div>
      <div className="summaryCardValue">{value}</div>
      <div className="summaryCardDesc">{desc}</div>
    </div>
  );
}