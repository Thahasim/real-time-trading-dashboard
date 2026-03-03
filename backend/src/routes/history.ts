
import { Router } from "express";
import { getHistoricalData } from "../marketData";

const router = Router();
router.get("/:symbol", (req, res) => res.json(getHistoricalData(req.params.symbol)));
export default router;
