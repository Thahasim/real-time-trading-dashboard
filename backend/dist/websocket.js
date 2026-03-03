"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupWebSocket = void 0;
const ws_1 = __importDefault(require("ws"));
const marketData_1 = require("./marketData");
const setupWebSocket = (server) => {
    const wss = new ws_1.default.Server({ server });
    wss.on("connection", (ws) => {
        console.log("WebSocket client connected");
        const listener = (data) => {
            ws.send(JSON.stringify(data));
        };
        marketData_1.marketEmitter.on("priceUpdate", listener);
        ws.on("close", () => {
            marketData_1.marketEmitter.removeListener("priceUpdate", listener);
        });
    });
};
exports.setupWebSocket = setupWebSocket;
