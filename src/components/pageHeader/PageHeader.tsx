// Page Header of dashboard

import "./PageHeader.css";
import { IoGridOutline } from "react-icons/io5";
import { IoTerminalOutline } from "react-icons/io5";

export function PageHeader() {
  return (
    <header className="pageHeader">
      <div className="pageHeaderTitle">Mission Control</div>
        <nav className="pageHeaderButtonGroup">
          <button className="pageHeaderDashboardButton">
            <IoGridOutline className="dashboardButtonIcon"></IoGridOutline>
            <span>Dashboard</span>
          </button>
          <button className="pageHeaderMessageButton">
            <IoTerminalOutline className="messageButtonIcon"></IoTerminalOutline>
            <span>Message</span>
          </button>
        </nav>
      <img className="pageHeaderIcon" src="/ant61Logo.svg" alt="ANT61 logo"/>
    </header>
  );
}
