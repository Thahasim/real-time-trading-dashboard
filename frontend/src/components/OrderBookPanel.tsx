
import { useEffect, useState } from "react";

export default function OrderBookPanel() {
  const [orders, setOrders] = useState<Array<{price: string; size: number}>>([]);
  const [trades, setTrades] = useState<Array<{price: string; size: number}>>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setOrders(o => [{ price: (100 + Math.random() * 5).toFixed(2), size: Math.floor(Math.random()*10) }, ...o].slice(0, 20));
      setTrades(t => [{ price: (100 + Math.random() * 5).toFixed(2), size: Math.floor(Math.random()*5) }, ...t].slice(0, 20));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="orderbook-panel">
      <h3>Order Book</h3>
      <div>{orders.map((o, i) => <div key={i} className="order-row"><span>${o.price}</span><span>{o.size}</span></div>)}</div>
      <h3 style={{marginTop:12}}>Recent Trades</h3>
      <div>{trades.map((t, i) => <div key={i} className="trade-row"><span>${t.price}</span><span>{t.size}</span></div>)}</div>
    </div>
  );
}
