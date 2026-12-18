import { PageHeader } from "./components/pageHeader/PageHeader";
import { SummaryRow } from "./components/summary/SummaryRow";
import { BatteryCard } from "./components/health/BatteryCard";
import { TemperatureCard } from "./components/health/TemperatureCard";
import { LatencyCard } from "./components/health/LatencyCard";
import { SignalCard } from "./components/health/SignalCard";

function App() {
  const testCards = [
    { label: "Overall Status", value: "SAFE", desc: "3 issues require attention" },
    { label: "Active Alerts", value: 3, desc: "3 active alerts" },
    { label: "Messages in Transit", value: 5, desc: "5 messsages transittng" },
    { label: "Data State", value: "FRESH", desc: "Current dashboard information is up-to-date" },
  ];

  return (
    <main>
      <PageHeader/>
      <SummaryRow cards={testCards}/>
      <BatteryCard/>
      <TemperatureCard/>
      <LatencyCard/>
      <SignalCard/>
    </main>
  );
}

export default App;