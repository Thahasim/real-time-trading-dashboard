
import { Router } from "express";
import { addAlert, USER_ALERTS } from "../alerts";

const router = Router();

router.post("/", (req, res) => {
  const user = (req as any).user as string;
  const { symbol, condition, value } = req.body as {
    symbol: string; condition: "above" | "below"; value: number;
  };
  addAlert(user, { symbol, condition, value });
  res.json({ status: "ok" });
});

router.get("/", (req, res) => {
  const user = (req as any).user as string;
  res.json(USER_ALERTS[user] || []);
});

export default router;
