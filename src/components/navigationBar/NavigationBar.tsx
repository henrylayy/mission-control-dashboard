import { IoGridOutline } from "react-icons/io5";
import { IoTerminalOutline } from "react-icons/io5";
import "./NavigationBar.css";

type NavigationBarComp = {
  setPage: (page: string) => void;
}

export function NavigationBar({ setPage }: NavigationBarComp) {
  return (
    <header className="navBar">
      <div className="navBarTitle">Mission Control</div>
        <nav className="navBarButtonGroup">
          <button
            type="button"
            onClick={() => setPage("dashboard")}
            className="navBarDashboardButton"
          >
            <IoGridOutline className="dashboardButtonIcon"></IoGridOutline>
            <span>Dashboard</span>
          </button>
          <button 
            type="button"
            onClick={() => setPage("message")}
            className="navBarMessageButton"
          >
            <IoTerminalOutline className="messageButtonIcon"></IoTerminalOutline>
            <span>Message</span>
          </button>
        </nav>
      <img className="navBarIcon" src="/ant61Logo.svg" alt="ANT61 logo"/>
    </header>
  );
}
