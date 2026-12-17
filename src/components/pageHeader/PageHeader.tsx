// Page Header of dashboard

import "./PageHeader.css";

export function PageHeader() {
  return (
    <header className="pageHeader">
      <div className="pageHeaderTitle">Mission Control</div>
        <nav className="pageHeaderButtonGroup">
          <button className="pageHeaderDashboardButton">Dashboard</button>
          <button className="pageHeaderMessageButton">Message</button>
        </nav>
      <img className="pageHeaderIcon" src="/ant61Logo.svg" alt="ANT61 logo"/>
    </header>
  );
}