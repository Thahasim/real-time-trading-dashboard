
import { EventEmitter } from "events";

export const alertEmitter = new EventEmitter();

// mock in-memory user alerts
export const USER_ALERTS: Record<
  string,
  Array<{ symbol: string; condition: "above" | "below"; value: number }>
> = {};

export function addAlert(user: string, alert: { symbol: string; condition: "above" | "below"; value: number }) {
  if (!USER_ALERTS[user]) USER_ALERTS[user] = [];
  USER_ALERTS[user].push(alert);
}
