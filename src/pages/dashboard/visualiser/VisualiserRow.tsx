import { MissionInfoCard } from "./missionInfo/MissionInfoCard";
import { SatelliteViewerCard } from "./satelliteViewer/SatelliteViewerCard";
import "./VisualiserRow.css";

export function VisualiserRow() {
  return (
    <div className="visualiserRow">
      <SatelliteViewerCard/>
      <MissionInfoCard/>
    </div>
  );
}
