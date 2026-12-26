import { useEffect, useState } from "react";
import { fetchJWT } from "../api/auth";
import { subscribeToStatusTelemetry, subscribeToOrientationTelemetry, subscribeToHealthTelemetry, type StatusTelemetry, type OrientationTelemetry, type HealthTelemetry } from "../api/subscriptions";

export function useStatusTelemetry(beaconUID: string) {
  const [telemetry, setTelemetry] = useState<StatusTelemetry | null>(null);

  useEffect(() => {
    if (!beaconUID) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToStatusTelemetry(token, (data) => {
          console.log("Status Telemetry data:", data);
          setTelemetry(data.beacon[0]);
        }, beaconUID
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
  }, [beaconUID]);

  const statusTelemetry = {
    beaconName: telemetry?.alias ?? "N/A",
    beaconState: telemetry?.status ?? "unknown",
    lastSeenAt: telemetry?.last_seen_at ?? null,
    latestUpdate: telemetry?.updated_at ?? null
  };

  return statusTelemetry;
}

export function useOrientationTelemetry(beaconUID: string) {
  const [telemetry, setTelemetry] = useState<OrientationTelemetry | null>(null);

  useEffect(() => {
    if (!beaconUID) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToOrientationTelemetry(token, (data) => {
          console.log("Orientation Telemetry data:", data);
          setTelemetry(data.beacon_telemetry_message[0]);
        }, beaconUID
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
  }, [beaconUID]);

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
      crc_state: telemetry?.crc_verified ?? null
    }
  };

  return orientationTelemetry;
}

export function useHealthTelemetry(beaconUID: string) {
  const [telemetry, setTelemetry] = useState<HealthTelemetry | null>(null);

  useEffect(() => {
    if (!beaconUID) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    async function load() {
      try {
        const { token } = await fetchJWT();
        if (cancelled) return;
        
        stop = subscribeToHealthTelemetry(token, (data) => {
          console.log("Health Telemetry data:", data);
          setTelemetry(data.beacon_telemetry_message[0]);
        }, beaconUID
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
  }, [beaconUID]);

  const healthTelemetry = {
    charging: telemetry?.battery_charging ?? null,
    batteryPercent: telemetry?.battery_remaining ?? null,
    temperatureDeg: telemetry?.temperature ?? null,
    latencyTime: telemetry?.latency ?? null,
    signalTime: telemetry?.signal_quality ?? null
  };

  return healthTelemetry;
}
