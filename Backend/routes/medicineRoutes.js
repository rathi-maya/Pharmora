import express from "express";
import { addMedicine, deleteMedicine, getAllMedicines, getMedicineById, updateMedicine, getStockSummary, getLowStockMedicines, getDashboardSummary} from "../controllers/medicineController.js";

const router = express.Router();

router.post("/", addMedicine);

router.get("/", getAllMedicines);

router.get("/stock-summary", getStockSummary);

router.get("/low-stock", getLowStockMedicines);

router.get("/dashboard-summary", getDashboardSummary);

router.get("/:id", getMedicineById);

router.put("/:id", updateMedicine);

router.delete("/:id", deleteMedicine);



export default router;