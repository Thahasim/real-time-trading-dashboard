
import { Router } from "express";
import { getTickers } from "../marketData";

const router = Router();
router.get("/", (req, res) => res.json({ tickers: getTickers() }));
export default router;
