
export default function TickerList({
  tickers, active, onSelect
}: { tickers: string[]; active: string; onSelect: (s: string) => void; }) {
  return (
    <div className="ticker-list">
      {tickers.map(t => (
        <button key={t} className={active === t ? "active" : ""} onClick={() => onSelect(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
