// ---------------------------------------------------------------------------
// EdgeGuardian — API client
// ---------------------------------------------------------------------------
// Thin axios wrapper around the FastAPI backend. Every endpoint returns the
// standard envelope { success, message, data }; the interceptor below unwraps
// it so callers receive the `data` payload directly (or throw on failure).
//
// Base URL comes from VITE_API_BASE_URL (see .env). All routes are prefixed
// with /api to match the backend's API_PREFIX.
// ---------------------------------------------------------------------------
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

const client = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// Unwrap the { success, message, data } envelope. On the backend a non-2xx
// status carries the same shape, so we surface `message` as the error text.
client.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && typeof body === "object" && "success" in body) {
      if (!body.success) {
        throw new Error(body.message || "Request failed");
      }
      return body.data;
    }
    // Fallback for any endpoint that doesn't use the envelope.
    return body;
  },
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Network error — is the backend running?";
    return Promise.reject(new Error(message));
  }
);

// --- Endpoint functions ----------------------------------------------------
// Each returns the already-unwrapped payload. ML endpoints (attack
// classification) are intentionally omitted for now — the model is not wired
// up yet. Attack/alert *logs* below are plain mock data, not ML inference.

export const getSystemMetrics = () => client.get("/system");
export const getNetworkMetrics = () => client.get("/network");
export const getDevices = () => client.get("/devices");
export const getDevice = (id) => client.get(`/devices/${id}`);
export const getAlerts = () => client.get("/alerts");
export const getAttacks = () => client.get("/attacks");
export const getHealth = () => client.get("/health");

export default client;
