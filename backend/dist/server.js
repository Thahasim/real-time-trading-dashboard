"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const tickers_1 = __importDefault(require("./routes/tickers"));
const history_1 = __importDefault(require("./routes/history"));
const websocket_1 = require("./websocket");
const marketData_1 = require("./marketData");
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    methods: ["GET"]
}));
app.use(express_1.default.json());
app.use("/tickers", tickers_1.default);
app.use("/history", history_1.default);
const server = http_1.default.createServer(app);
(0, websocket_1.setupWebSocket)(server);
(0, marketData_1.startMockMarketFeed)();
server.listen(4000, () => console.log("Backend running on http://localhost:4000"));
