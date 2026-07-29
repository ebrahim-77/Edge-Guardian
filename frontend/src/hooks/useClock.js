import { useEffect, useState } from "react";

// Live-updating clock. Returns a Date, ticking every second.
// Guarded so the initial render is deterministic-friendly.
export function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}
