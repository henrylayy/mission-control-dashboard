import { useState } from "react";
import { NavigationBar } from "./components/navigationBar/NavigationBar";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { Message } from "./pages/messages/Message";

function App() {
  const [page, setPage] = useState('dashboard');

  // Using hidden so it doesn't have to keep calling API to regenerate page
  return (
    <main>
      <NavigationBar setPage={setPage} />
      <div hidden={page === "message"}>
        <Dashboard/>
      </div>
      <div hidden={page === "dashboard"}>
        <Message/>
      </div>
    </main>
  );
}

export default App;
