
import { useEffect, useRef, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getBackendUrl } from "../api";

type PriceUpdate = { type?: "price" | "alert"; symbol: string; price: number; ts: number; };

function httpToWs(httpUrl: string, token: string | null) {
  const u = new URL(httpUrl);
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = "/";
  u.search = `token=${encodeURIComponent(token || "")}`;
  return u.toString();
}

export default function LiveChart({ symbol }: { symbol: string }) {
  const [data, setData] = useState<PriceUpdate[]>([]);
  const [flash, setFlash] = useState<"up" | "down" | "">("");
  const lastPrice = useRef<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const ws = new WebSocket(httpToWs(getBackendUrl(), token));

    ws.onmessage = (msg) => {
      try {
        const upd: PriceUpdate = JSON.parse(msg.data);
        if ((upd.type === "price" || !upd.type) && upd.symbol === symbol) {
          if (lastPrice.current !== null) {
            if (upd.price > lastPrice.current) setFlash("up");
            else if (upd.price < lastPrice.current) setFlash("down");
            else setFlash("");
          }
          lastPrice.current = upd.price;
          setTimeout(() => setFlash(""), 600);
          setData((prev) => [...prev.slice(-49), upd]);
        }
      } catch {}
    };

    return () => ws.close();
  }, [symbol]);

  return (
    <div className={`flash-price ${flash}`}>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <XAxis dataKey="ts" tickFormatter={(v) => new Date(v).toLocaleTimeString()} minTickGap={24}/>
          <YAxis />
          <Tooltip formatter={(v: any) => Number(v).toFixed(2)} labelFormatter={(l) => new Date(Number(l)).toLocaleTimeString()} />
          <Line type="monotone" dataKey="price" stroke="#4c8bf5" dot={false} strokeWidth={2} isAnimationActive={false}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
