import { SummaryRow } from "./components/summary/SummaryRow";

function App() {
  const testCards = [
    { label: "Overall Status", value: "SAFE", desc: "3 issues require attention" },
    { label: "Active Alerts", value: 3, desc: "3 active alerts" },
    { label: "Messages in Transit", value: 5, desc: "5 messsages transittng" },
    { label: "Data State", value: "FRESH", desc: "Current dashboard information is up-to-date" },
  ];

  return (
    <SummaryRow cards={testCards}/>
  );
}

export default App;