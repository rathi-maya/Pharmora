import express from "express";
import Medicine from "../models/Medicine.js";
import Batch from "../models/Batch.js";
import processStockRows from "../utils/processStockRows.js";

const router = express.Router();

router.post("/stock", async (req, res) => {
  try {

    let addedCount =0;
    let updatedCount =0;
    let skippedCount =0;
    const { importType, medicines } = req.body;

    if (!Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({
        message: "No medicine data found."
      });
    }

    if (!["stock", "update"].includes(importType)) {
      return res.status(400).json({
        message: "Invalid import type."
      });
    }

    const processedMedicines = processStockRows(medicines);

    for (const row of processedMedicines) {
      const {
        "Medicine Name": name,
        Category: category,
        Manufacturer: manufacturer,
        "Minimum Stock": minimumStock,
        "Batch Number": batchNumber,
        "Expiry Date": expiryDate,
        Quantity: quantity
      } = row;

      let medicine = await Medicine.findOne({
        name: { $regex: `^${name.trim()}$`, $options: "i" }
      });

      if (!medicine && importType === "stock") {
        medicine = await Medicine.create({
          name: name.trim(),
          category: category.trim(),
          manufacturer: manufacturer?.trim() || "",
          minimumStock:
  minimumStock !== undefined && String(minimumStock).trim() !== ""
    ? Number(minimumStock)
    : 10
        });

  
      } else if (!medicine && importType === "update") {
        skippedCount++;
        continue;
      }

      let batch = await Batch.findOne({
        medicineId: medicine._id,
        batchNumber: batchNumber.trim()
      });

      if (!batch && importType === "stock") {
        batch = await Batch.create({
          medicineId: medicine._id,
          batchNumber: batchNumber.trim(),
          expiryDate: new Date(expiryDate),
          quantity: Number(quantity)
        });

  addedCount++;
      } else if (!batch && importType === "update") {
        skippedCount++;
        continue;
      } else {
        if (importType === "stock") {
          batch.quantity += Number(quantity);
        } else if (importType === "update") {
          batch.quantity = Number(quantity);
        }

        await batch.save();
        updatedCount++;
      }
    }

    res.status(200).json({
      message: "Stock data received successfully",
      count: processedMedicines.length,
      addedCount,
  updatedCount,
  skippedCount
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to import stock data",
      error: error.message
    });
  }
});

export default router;