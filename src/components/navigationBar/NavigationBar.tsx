import { IoGridOutline } from "react-icons/io5";
import { IoTerminalOutline } from "react-icons/io5";
import "./NavigationBar.css";

export function NavigationBar() {
  return (
    <header className="navBar">
      <div className="navBarTitle">Mission Control</div>
        <nav className="navBarButtonGroup">
          <button className="navBarDashboardButton">
            <IoGridOutline className="dashboardButtonIcon"></IoGridOutline>
            <span>Dashboard</span>
          </button>
          <button className="navBarMessageButton">
            <IoTerminalOutline className="messageButtonIcon"></IoTerminalOutline>
            <span>Message</span>
          </button>
        </nav>
      <img className="navBarIcon" src="/ant61Logo.svg" alt="ANT61 logo"/>
    </header>
  );
}
