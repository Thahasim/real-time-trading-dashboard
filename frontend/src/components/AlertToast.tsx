
export default function AlertToast({ alert }: { alert: any }) {
  return (
    <div className="toast">
      <strong>{alert.symbol}</strong> is {alert.condition} {alert.target}<br/>
      Current: {alert.price}
    </div>
  );
}
