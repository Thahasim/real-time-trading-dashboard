
import { Request, Response, NextFunction } from "express";
import { validateToken } from "../routes/auth";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Missing token" });

  const user = validateToken(token);
  if (!user) return res.status(401).json({ error: "Invalid token" });

  (req as any).user = user;
  next();
}
