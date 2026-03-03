
import { useEffect, useState } from "react";
import { getBackendUrl } from "../api";

export default function Sparkline({ symbol }: { symbol: string }) {
  const [points, setPoints] = useState<number[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const base = new URL(getBackendUrl());
    base.protocol = base.protocol === "https:" ? "wss:" : "ws:";
    base.pathname = "/";
    base.search = `token=${encodeURIComponent(token || "")}`;
    const ws = new WebSocket(base.toString());

    ws.onmessage = (msg) => {
      try {
        const data = JSON.parse(msg.data);
        if ((data.type === "price" || !data.type) && data.symbol === symbol) {
          setPoints((prev) => [...prev.slice(-19), data.price]);
        }
      } catch {}
    };

    return () => ws.close();
  }, [symbol]);

  const width = 120, height = 40, step = 6;
  const pts = points.map((p, i) => `${i * step},${height - (p % height)}`).join(" ");

  return (
    <svg width={width} height={height} className="sparkline">
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={pts} />
    </svg>
  );
}
