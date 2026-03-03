
import { useEffect, useState } from "react";
import TickerList from "./components/TickerList";
import LiveChart from "./components/LiveChart";
import ThemeToggle from "./components/ThemeToggle";
import NewAlert from "./components/NewAlert";
import AlertToast from "./components/AlertToast";
import Sparkline from "./components/Sparkline";
import OrderBookPanel from "./components/OrderBookPanel";
import { fetchTickers } from "./api";

export default function App() {
  const [tickers, setTickers] = useState<string[]>([]);
  const [selected, setSelected] = useState("AAPL");
  const [toast, setToast] = useState<any>(null);

  useEffect(() => {
    fetchTickers().then(d => setTickers(d.tickers)).catch(e => console.error(e));
  }, []);

  // Global WS for alerts (optional; charts also open their own WS)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const u = new URL(import.meta.env.VITE_BACKEND_URL || "http://localhost:4000");
    u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
    u.pathname = "/";
    u.search = `token=${encodeURIComponent(token || "")}`;
    const ws = new WebSocket(u.toString());

    ws.onmessage = (msg) => {
      try {
        const data = JSON.parse(msg.data);
        if (data.type === "alert") {
          setToast(data);
          setTimeout(() => setToast(null), 4000);
        }
      } catch {}
    };

    return () => ws.close();
  }, []);

  return (
    <div className="layout-grid">
      <aside className="sidebar">
        <h1 className="sidebar-title">Trading Dashboard</h1>
        <ThemeToggle />

        <h3>Tickers</h3>
        <TickerList tickers={tickers} active={selected} onSelect={setSelected} />

        <div style={{ marginTop: 12 }}>
          <h3>Quick Glance</h3>
          {["AAPL", "TSLA", "BTC-USD"].map(s => (
            <div className="sparkline-item" key={s}>
              <span>{s}</span>
              <Sparkline symbol={s} />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 12 }}>
          <NewAlert onCreated={() => { /* could refresh alert list */ }} />
        </div>

        <div style={{ marginTop: 12 }}>
          <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.reload();
        }}
      >
        🚪 Logout
      </button>
        </div>

      

      </aside>

      <main className="main-content">
        
        <h2>{selected} — Live Price Chart</h2>
        <div className="chart-card">
          <LiveChart symbol={selected} />
        </div>

        <h2 style={{ marginTop: 24 }}>Multi‑Chart View</h2>
        <div className="chart-grid">
          {tickers.map((sym) => (
            <div className="chart-card" key={sym}>
              <h3>{sym}</h3>
              <LiveChart symbol={sym} />
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: 24 }}>Order Book & Trades</h2>
        <OrderBookPanel />
      </main>

      {toast && <AlertToast alert={toast} />}
    </div>
  );
}
