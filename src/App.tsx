import { useState } from "react";
import { NavigationBar } from "./components/navigationBar/NavigationBar";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { MessagePage } from "./pages/message/MessagePage";

function App() {
  const [page, setPage] = useState('dashboard');

  // Using hidden so it doesn't have to keep calling API to regenerate page
  return (
    <main>
      <NavigationBar setPage={setPage} />
      <div hidden={page === "message"}>
        <DashboardPage/>
      </div>
      <div hidden={page === "dashboard"}>
        <MessagePage/>
      </div>
    </main>
  );
}

export default App;
