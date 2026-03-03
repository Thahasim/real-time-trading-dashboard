"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHistoricalData = exports.getTickers = exports.startMockMarketFeed = exports.marketEmitter = exports.tickers = void 0;
const events_1 = require("events");
exports.tickers = ["AAPL", "TSLA", "BTC-USD"];
const prices = {
    AAPL: 180,
    TSLA: 250,
    "BTC-USD": 45000
};
exports.marketEmitter = new events_1.EventEmitter();
const startMockMarketFeed = () => {
    setInterval(() => {
        exports.tickers.forEach((symbol) => {
            const change = (Math.random() - 0.5) * 2;
            prices[symbol] = +(prices[symbol] + change).toFixed(2);
            const update = {
                symbol,
                price: prices[symbol],
                ts: Date.now()
            };
            exports.marketEmitter.emit("priceUpdate", update);
        });
    }, 1000);
};
exports.startMockMarketFeed = startMockMarketFeed;
const getTickers = () => exports.tickers;
exports.getTickers = getTickers;
const getHistoricalData = (symbol) => {
    return Array.from({ length: 50 }).map((_, i) => ({
        ts: Date.now() - i * 60000,
        price: +(prices[symbol] + Math.random() * 4 - 2).toFixed(2)
    }));
};
exports.getHistoricalData = getHistoricalData;
