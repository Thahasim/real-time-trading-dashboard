"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const marketData_1 = require("../marketData");
const router = (0, express_1.Router)();
router.get("/:symbol", (req, res) => {
    res.json((0, marketData_1.getHistoricalData)(req.params.symbol));
});
exports.default = router;
