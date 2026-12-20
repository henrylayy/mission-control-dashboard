import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { subscribeToOrientationTelemetry } from "../api/subscriptions";

// To replace type <any> with telemetry later
export function useTelemetry() {
  const [telemetry, setTelemetry] = useState<any>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToOrientationTelemetry(token, (data) => {
          console.log("Telemetry data:", data);
          setTelemetry(data.beacon_telemetry_message[0]);
        }
      );
      } catch (err) {
        if (!cancelled) {
          console.error("Authentication failed:", err);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  const orientationTelemetry = {
    coordinate: {
      latitude: telemetry?.location_latitude ?? 0,
      longitude: telemetry?.location_longitude ?? 0,
      altitude: telemetry?.location_altitude ?? 0,
      precision: telemetry?.location_precision ?? 0,
      timestamp: telemetry?.location_timestamp ?? "--"
    }, 
    attitude: {
      acceleration: {
        x: telemetry?.imu_acc_x ?? 0,
        y: telemetry?.imu_acc_y ?? 0,
        z: telemetry?.imu_acc_z ?? 0
      },
      rotation: {
        x: telemetry?.imu_rot_x ?? 0,
        y: telemetry?.imu_rot_y ?? 0,
        z: telemetry?.imu_rot_z ?? 0
      },
      orientation: {
        x: telemetry?.orientation_x ?? 0,
        y: telemetry?.orientation_y ?? 0
      },
      precision: {
        acceleration: telemetry?.imu_acc_precision ?? 0,
        rotation: telemetry?.imu_rot_precision ?? 0,
        orientation: telemetry?.orientation_precision ?? 0
      },
      firmware: telemetry?.firmware_version || "N/A",
      crc_state: telemetry?.crc_verified ?? false
    }
  };

  return orientationTelemetry;
}

