
import express from "express";
import http from "http";
import cors from "cors";

import tickersRoute from "./routes/tickers";
import historyRoute from "./routes/history";
import alertsRoute from "./routes/alerts";
import authRoute from "./routes/auth";

import { authMiddleware } from "./middleware/auth";
import { setupWebSocket } from "./websocket";
import { startMockMarketFeed } from "./marketData";

const app = express();
app.use(express.json());

// Allow local dev origins (3000/3001/5173 etc.)
app.use(cors({ origin: /http:\/\/localhost:\d+$/, methods: ["GET", "POST"] }));

// Public auth route
app.use("/auth", authRoute);

// Protected routes
app.use("/tickers", authMiddleware, tickersRoute);
app.use("/history", authMiddleware, historyRoute);
app.use("/alerts", authMiddleware, alertsRoute);

const server = http.createServer(app);

// WS & feed
setupWebSocket(server);
startMockMarketFeed();

server.listen(4000, () => console.log("Backend running at http://localhost:4000"));

