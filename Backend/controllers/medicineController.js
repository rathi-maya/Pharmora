import mongoose from "mongoose";
import Medicine from "../models/Medicine.js";
import Batch from "../models/Batch.js";
import { getStockSummaryData } from "../utils/stockUtils.js";

//add medicine
export const addMedicine = async (req, res) => {
  try {
    const { name, category, manufacturer } = req.body;

    const medicine = await Medicine.create({
      name,
      category,
      manufacturer,
    });

    res.status(201).json({
      message: "Medicine added Succesfully",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// retrieve All Medicines
export const getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find();

    res.status(200).json({
      count: medicines.length,
      medicines,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//retrieve specific  medicine
export const getMedicineById = async (req, res) => {
  try {
    const { id } = req.params;

     if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

    const medicine = await Medicine.findById(id);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }
    res.status(200).json({
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// update medicine
export const updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;

     if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

    const medicine = await Medicine.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!medicine) {
      return res.status(404).json({
        message: "medicine not found",
      });
    }
    res.status(200).json({
      message: "Medicine updated Successfully",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// delete medicine
export const deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;

     if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

    const medicine = await Medicine.findByIdAndDelete(id);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    await Batch.deleteMany({medicineId: id})

    return res.send(200).json({
      message: "Medicine deleted succesfully",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//stock summary
export const getStockSummary = async (req, res) => {
  try {
    const stockSummary = await getStockSummaryData();
    res.status(200).json({
      stockSummary
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
    0;
  }
};

export const getLowStockMedicines = async (req, res) => {
    try {
        const stockSummary = await getStockSummaryData();
        console.log("Dashboard API called");

        const lowStock = stockSummary.filter(
            (medicine) => medicine.totalStock < medicine.minimumStock
        );

        res.status(200).json({
            count: lowStock.length,
            lowStock
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getDashboardSummary = async (req, res) => {
    try {
        // 1. Total medicines
        const totalMedicines = await Medicine.countDocuments();

        // 2. Total stock
        const batches = await Batch.find();

        const totalStock = batches.reduce(
            (total, batch) => total + batch.quantity,
            0
        );

        // 3. Low stock count
        const stockSummary = await getStockSummaryData();

        const lowStockCount = stockSummary.filter(
            (medicine) => medicine.totalStock < medicine.minimumStock
        ).length;

        // 4. Soon-to-expire count
        const today = new Date();

        const fourMonthsLater = new Date();
        fourMonthsLater.setMonth(fourMonthsLater.getMonth() + 4);

        const expiryCount = await Batch.countDocuments({
            expiryDate: {
                $gte: today,
                $lte: fourMonthsLater
            }
        });

        res.status(200).json({
            totalMedicines,
            totalStock,
            lowStockCount,
            expiryCount
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
