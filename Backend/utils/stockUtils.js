import Batch from "../models/Batch.js";
import Medicine from "../models/Medicine.js";

export const getStockSummaryData = async () => {
    const medicines = await Medicine.find();

    const stockSummary = await Promise.all(
        medicines.map(async (medicine) => {
            const batches = await Batch.find({
                medicineId: medicine._id
            });

            const totalStock = batches.reduce(
                (total, batch) => total + batch.quantity,
                0
            );

            return {
                medicineId: medicine._id,
                name: medicine.name,
                category: medicine.category,
                minimumStock: medicine.minimumStock,
                totalStock
            };
        })
    );

    return stockSummary;
};