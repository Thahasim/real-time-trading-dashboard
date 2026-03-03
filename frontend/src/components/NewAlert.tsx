
import { useState } from "react";
import { createAlert } from "../api";

export default function NewAlert({ onCreated }: { onCreated: () => void }) {
  const [symbol, setSymbol] = useState("AAPL");
  const [condition, setCondition] = useState<"above" | "below">("above");
  const [value, setValue] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await createAlert({ symbol, condition, value: Number(value) });
    onCreated();
    setValue("");
  }

  return (
    <form className="alert-form" onSubmit={submit} style={{display:"flex", flexDirection:"column", gap:8}}>
      <h3>Create Alert</h3>
      <label>Symbol</label>
      <select value={symbol} onChange={e => setSymbol(e.target.value)}>
        <option>AAPL</option><option>TSLA</option><option>BTC-USD</option>
      </select>

      <label>Condition</label>
      <select value={condition} onChange={e => setCondition(e.target.value as any)}>
        <option value="above">Above</option>
        <option value="below">Below</option>
      </select>

      <label>Value</label>
      <input type="number" value={value} onChange={e => setValue(e.target.value)} required />

      <button type="submit">Add Alert</button>
    </form>
  );
}
