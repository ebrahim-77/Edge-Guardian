# ---------------------------------------------------------------------------
# EdgeGuardian — Network info collection (psutil)
# ---------------------------------------------------------------------------
# Wraps psutil.net_io_counters. Rate calculation (packets/sec) requires state
# across calls, so it lives in the NetworkService rather than here — this
# module only exposes a raw counter snapshot.
# ---------------------------------------------------------------------------
import time

import psutil


def get_net_counters() -> dict:
    """
    Snapshot of cumulative network counters since boot, plus a monotonic
    timestamp used by the service to compute per-second rates.
    """
    io = psutil.net_io_counters()
    return {
        "bytes_sent": io.bytes_sent,
        "bytes_recv": io.bytes_recv,
        "packets_sent": io.packets_sent,
        "packets_recv": io.packets_recv,
        # perf_counter is monotonic and unaffected by wall-clock changes,
        # making it the right basis for a rate denominator.
        "timestamp": time.perf_counter(),
    }
