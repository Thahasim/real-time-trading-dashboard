
import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();
const SECRET = "dev-only-secret"; // TODO: move to process.env in real deployments

type UserRecord = { password: string; name: string };
const USERS: Record<string, UserRecord> = {
  "john@example.com": { password: "password123", name: "John Doe" },
  "demo@demo.com":   { password: "demo",         name: "Demo User" }
};

router.post("/login", (req, res) => {
  const { email, password } = req.body as { email: string; password: string };
  const user = USERS[email];

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ sub: email, name: user.name }, SECRET, { expiresIn: "8h" });
  res.json({ token, user: { email, name: user.name } });
});

export function validateToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, SECRET) as any;
    return payload.sub || null;
  } catch {
    return null;
  }
}

export default router;
