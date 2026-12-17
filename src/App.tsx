import { SummaryRow } from "./components/SummaryRow";

function App() {
  const testCards = [
    { label: "Total Revenue", value: "$12,450", desc: "+12% this month" },
    { label: "Active Users", value: 1240, desc: "+5% this month" },
    { label: "Conversion", value: "3.4%", desc: "-0.2% this month" },
    { label: "New Orders", value: 89, desc: "+18% this month" },
  ];

  return (
    <SummaryRow cards={testCards}/>
  );
}

export default App;