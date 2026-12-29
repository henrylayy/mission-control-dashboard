import { IoGridOutline } from "react-icons/io5";
import { IoTerminalOutline } from "react-icons/io5";
import "./NavigationBar.css";
import { useState } from "react";

type NavigationBarComp = {
  setPage: (page: string) => void;
}

export function NavigationBar({ setPage }: NavigationBarComp) {
  const [activePage, setActivePage] = useState("overview");

  return (
    <header className="navBar">
      <div className="navBarTitle">Mission Control</div>
        <nav className="navBarButtonGroup">
          <button
            type="button"
            onClick={() => {
              setPage("overview"); 
              setActivePage("overview");
            }}
            className={`navBarOverviewButton ${activePage === "overview" ? "active" : ""}`}
          >
            <IoGridOutline className="overviewButtonIcon"></IoGridOutline>
            <span>Overview</span>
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
