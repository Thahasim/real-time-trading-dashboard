
import { EventEmitter } from "events";
import { PriceUpdate } from "./types/PriceUpdate";
import { USER_ALERTS, alertEmitter } from "./alerts";

export const tickers = ["AAPL", "TSLA", "BTC-USD"];
const prices: Record<string, number> = { AAPL: 180, TSLA: 250, "BTC-USD": 45000 };

export const marketEmitter = new EventEmitter();

export function startMockMarketFeed() {
  setInterval(() => {
    tickers.forEach((symbol) => {
      const change = (Math.random() - 0.5) * 2; // +/- 1
      prices[symbol] = +(prices[symbol] + change).toFixed(2);

      const update: PriceUpdate = { symbol, price: prices[symbol], ts: Date.now() };
      marketEmitter.emit("priceUpdate", update);

      // evaluate alerts
      for (const user in USER_ALERTS) {
        USER_ALERTS[user].forEach((a) => {
          if (a.symbol !== symbol) return;
          if ((a.condition === "above" && update.price >= a.value) ||
              (a.condition === "below" && update.price <= a.value)) {
            alertEmitter.emit("alert", {
              user,
              symbol,
              price: update.price,
              target: a.value,
              condition: a.condition,
              ts: update.ts
            });
          }
        });
      }
    });
  }, 1000);
}

export const getTickers = () => tickers;

export const getHistoricalData = (symbol: string) =>
  Array.from({ length: 50 }).map((_, i) => ({
    ts: Date.now() - i * 60000,
    price: +(prices[symbol] + Math.random() * 4 - 2).toFixed(2)
  })).reverse();
