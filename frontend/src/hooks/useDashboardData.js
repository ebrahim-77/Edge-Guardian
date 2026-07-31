// ---------------------------------------------------------------------------
// EdgeGuardian — Dashboard data hook
// ---------------------------------------------------------------------------
// Fetches all live dashboard endpoints on mount and re-polls on an interval.
// Returns { data, loading, error, lastUpdated } where `data` holds the raw
// payloads keyed by domain. Mapping to component props happens in the page.
//
// Endpoints are fetched with Promise.allSettled so one failing route (e.g. a
// not-yet-implemented feature) never blanks the whole dashboard.
// ---------------------------------------------------------------------------
import { useCallback, useEffect, useRef, useState } from "react";

import {
  getAlerts,
  getAttacks,
  getDevices,
  getNetworkMetrics,
  getSystemMetrics,
} from "@/services/api";

const POLL_MS = Number(import.meta.env.VITE_API_POLL_MS ?? 5000);

export default function useDashboardData() {
  const [data, setData] = useState({
    system: null,
    network: null,
    devices: null,
    attacks: null,
    alerts: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Avoid state updates after unmount.
  const mounted = useRef(true);

  const fetchAll = useCallback(async () => {
    const results = await Promise.allSettled([
      getSystemMetrics(),
      getNetworkMetrics(),
      getDevices(),
      getAttacks(),
      getAlerts(),
    ]);
    if (!mounted.current) return;

    const [system, network, devices, attacks, alerts] = results;
    const anyFulfilled = results.some((r) => r.status === "fulfilled");
    const firstError = results.find((r) => r.status === "rejected");

    setData((prev) => ({
      system: system.status === "fulfilled" ? system.value : prev.system,
      network: network.status === "fulfilled" ? network.value : prev.network,
      devices: devices.status === "fulfilled" ? devices.value : prev.devices,
      attacks: attacks.status === "fulfilled" ? attacks.value : prev.attacks,
      alerts: alerts.status === "fulfilled" ? alerts.value : prev.alerts,
    }));

    // Only surface an error if nothing came back at all (backend down).
    setError(anyFulfilled ? null : firstError?.reason?.message ?? "Backend unreachable");
    setLoading(false);
    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    mounted.current = true;
    fetchAll();
    const id = setInterval(fetchAll, POLL_MS);
    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, [fetchAll]);

  return { data, loading, error, lastUpdated, refetch: fetchAll };
}
