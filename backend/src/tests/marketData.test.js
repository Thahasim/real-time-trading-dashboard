"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const marketData_1 = require("../src/marketData");
describe("Market Data Tests", () => {
    test("tickers list returns valid symbols", () => {
        expect((0, marketData_1.getTickers)()).toContain("AAPL");
    });
    test("historical data returns array with price & timestamp", () => {
        const data = (0, marketData_1.getHistoricalData)("AAPL");
        expect(Array.isArray(data)).toBe(true);
        expect(data[0]).toHaveProperty("price");
        expect(data[0]).toHaveProperty("ts");
    });
});
``;
