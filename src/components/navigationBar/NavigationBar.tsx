import { IoGridOutline } from "react-icons/io5";
import { IoTerminalOutline } from "react-icons/io5";
import "./NavigationBar.css";
import { useState } from "react";

type NavigationBarComp = {
  setPage: (page: string) => void;
}

export function NavigationBar({ setPage }: NavigationBarComp) {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <header className="navBar">
      <div className="navBarTitle">Mission Control</div>
        <nav className="navBarButtonGroup">
          <button
            type="button"
            onClick={() => {
              setPage("dashboard"); 
              setActivePage("dashboard");
            }}
            className={`navBarDashboardButton ${activePage === "dashboard" ? "active" : ""}`}
          >
            <IoGridOutline className="dashboardButtonIcon"></IoGridOutline>
            <span>Dashboard</span>
          </button>
          <button 
            type="button"
            onClick={() => {
              setPage("message");
              setActivePage("message");
            }}
            className={`navBarMessageButton ${activePage === "message" ? "active" : ""}`}
          >
            <IoTerminalOutline className="messageButtonIcon"></IoTerminalOutline>
            <span>Message</span>
          </button>
        </nav>
      <img className="navBarIcon" src="/ant61Logo.svg" alt="ANT61 logo"/>
    </header>
  );
}
