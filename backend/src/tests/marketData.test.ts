
import { getTickers, getHistoricalData } from "../marketData";

describe("Market Data Tests", () => {
  test("tickers list returns valid symbols", () => {
    expect(getTickers()).toContain("AAPL");
  });

  test("historical data returns array with price & timestamp", () => {
    const data = getHistoricalData("AAPL");
    expect(Array.isArray(data)).toBe(true);
    expect(data[0]).toHaveProperty("price");
    expect(data[0]).toHaveProperty("ts");
  });
});
``
