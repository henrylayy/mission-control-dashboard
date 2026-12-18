import type React from "react";
import "./HealthCard.css";

type HealthCardComp = {
  title: string,
  status: string,
  children: React.ReactNode
}

export function HealthCard({ title, status, children } : HealthCardComp) {
  return (
    <div className="healthCard">
      <div className="healthCardHeader">
        <h1>{title}</h1>
        <p>{status}</p>
      </div>

      <div className="healthCardBody">
        {children}
      </div>
    </div>
  )
}