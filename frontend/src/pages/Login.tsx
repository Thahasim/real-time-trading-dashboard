
import { useState } from "react";
import { login } from "../api";

export default function Login({ onLogin }: { onLogin: (data: any) => void }) {
  const [email, setEmail] = useState("demo@demo.com");
  const [password, setPassword] = useState("demo");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(email, password);
      onLogin(data);
    } catch (e: any) {
      alert("Invalid credentials");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={submit}>
        <h2>Sign In</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}/>
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}/>
        <button type="submit" disabled={loading}>{loading ? "..." : "Login"}</button>
      </form>
    </div>
  );
}
