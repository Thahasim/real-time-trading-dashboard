
import { createRoot } from "react-dom/client";
import ThemeProvider from "./ThemeContext";
import "./styles.css";
import App from "./App";
import Login from "./pages/Login";
import { useState } from "react";

function Root() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  if (!token) {
    return <Login onLogin={(data: any) => { localStorage.setItem("token", data.token); setToken(data.token); location.reload(); }} />;
  }
  return <App />;
}

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <Root />
  </ThemeProvider>
);
