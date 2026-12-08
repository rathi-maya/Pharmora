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

    const medicine = await Medicine.findByIdAndDelete(id);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }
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