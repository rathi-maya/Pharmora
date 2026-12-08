import express from "express";
import { addBatch, deleteBatch, getAllBatches, getBatchById, updateBatch, getExpiryAlerts } from "../controllers/batchController.js";

const router = express.Router();

router.post("/", addBatch);

router.get("/", getAllBatches)

router.get("/expiry-alerts", getExpiryAlerts);

router.get("/:id", getBatchById)

router.put("/:id", updateBatch);

router.delete("/:id", deleteBatch)


export default router;  