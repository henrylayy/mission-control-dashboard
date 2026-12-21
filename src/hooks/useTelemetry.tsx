import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { subscribeToStatusTelemetry, subscribeToOrientationTelemetry, subscribeToHealthTelemetry } from "../api/subscriptions";

// TO FIX : all any types


export function useStatusTelemetry() {
  const [telemetry, setTelemetry] = useState<any>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      // Token authentication
      let token: string;
      try {
        ({ token } = await fetchJWT());
      } catch (err) {
        if (!cancelled) {
          console.error("Authentication failed:", err);
        }
        return;
      }
      if (cancelled) return;

      try {
        stop = subscribeToStatusTelemetry(token, (data) => {
          console.log("Beacon Telemetry data:", data);
          setTelemetry(data.beacon[0]);
        });
      } catch (err) {
        if (!cancelled) {
          console.error("Beacon telemetry subscription failed:", err);
        }
      }
    }
    
    load();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  const statusTelemetry = {
    beaconName: telemetry?.alias ?? "N/A",
    beaconState: telemetry?.status ?? "INVALID",
    lastSeenAt: telemetry?.last_seen_at ?? "--",
    latestUpdate: telemetry?.updated_at ?? "--",
  };

  return statusTelemetry;
}

export function useOrientationTelemetry() {
  const [telemetry, setTelemetry] = useState<any>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToOrientationTelemetry(token, (data) => {
          console.log("Orientation Telemetry data:", data);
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

export function useHealthTelemetry() {
  const [telemetry, setTelemetry] = useState<any>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToHealthTelemetry(token, (data) => {
          console.log("Health Telemetry data:", data);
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

  const healthTelemetry = {
    charging: telemetry?.battery_charging ?? false,
    batteryPercent: telemetry?.battery_remaining ?? 0,
    temperatureDeg: telemetry?.temperature ?? 0,
    latencyTime: telemetry?.latency ?? 0,
    signalTime: telemetry?.signal_quality ?? 0
  };

  return healthTelemetry;
}