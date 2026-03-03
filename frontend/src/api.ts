
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function handleJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    try {
      const data = JSON.parse(text);
      throw new Error(JSON.stringify(data));
    } catch {
      throw new Error(text || `HTTP ${res.status}`);
    }
  }
  return res.json();
}

export function getBackendUrl() {
  return BACKEND_URL;
}

export async function login(email: string, password: string) {
  const res = await fetch(`${BACKEND_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await handleJson<{ token: string; user: { email: string; name: string } }>(res);
  localStorage.setItem("token", data.token);
  return data;
}

export async function fetchTickers() {
  const res = await fetch(`${BACKEND_URL}/tickers`, { headers: authHeaders() });
  return handleJson<{ tickers: string[] }>(res);
}

export async function fetchHistory(symbol: string) {
  const res = await fetch(`${BACKEND_URL}/history/${encodeURIComponent(symbol)}`, {
    headers: authHeaders()
  });
  return handleJson<Array<{ ts: number; price: number }>>(res);
}

export async function createAlert(input: { symbol: string; condition: "above" | "below"; value: number; }) {
  const res = await fetch(`${BACKEND_URL}/alerts`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(input)
  });
  return handleJson(res);
}

export async function listAlerts() {
  const res = await fetch(`${BACKEND_URL}/alerts`, { headers: authHeaders() });
  return handleJson(res);
}
