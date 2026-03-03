
import WebSocket from "ws";
import { Server } from "http";
import { marketEmitter } from "./marketData";
import { alertEmitter } from "./alerts";
import { validateToken } from "./routes/auth";

export function setupWebSocket(server: Server) {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws, req) => {
    const params = new URL(req.url || "/", "http://localhost").searchParams;
    const token = params.get("token");
    const user = token ? validateToken(token) : null;

    if (!user) {
      ws.close(1008, "Invalid token");
      return;
    }

    const priceListener = (data: any) =>
      ws.send(JSON.stringify({ type: "price", ...data }));

    const alertListener = (data: any) => {
      if (data.user === user) ws.send(JSON.stringify({ type: "alert", ...data }));
    };

    marketEmitter.on("priceUpdate", priceListener);
    alertEmitter.on("alert", alertListener);

    ws.on("close", () => {
      marketEmitter.removeListener("priceUpdate", priceListener);
      alertEmitter.removeListener("alert", alertListener);
    });
  });
}
