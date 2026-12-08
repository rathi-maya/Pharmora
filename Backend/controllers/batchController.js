import mongoose from "mongoose";
import Batch from "../models/Batch.js"
import Medicine from "../models/Medicine.js"

// Add Batch
export const addBatch = async (req, res) => {
    try {
        const { medicineId, batchNumber, expiryDate, quantity } = req.body;

        const medicine = await Medicine.findById(medicineId);

        if (!medicine) {
            return res.status(404).json({
                message: "Medicine not found"
            });
        }

        const batch = await Batch.create({
            medicineId,
            batchNumber,
            expiryDate,
            quantity
        });

        res.status(201).json({
            message: "Batch added successfully",
            batch
        });

    } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }

    res.status(500).json({
        message: error.message
    });
}
};

//retrieve all batch
export const getAllBatches = async(req,res)=>{
    try{
        const batches = await Batch.find().populate("medicineId");

        res.status(200).json({
            count: batches.length,
            batches
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};  

//retrieve by id
export const getBatchById =  async(req,res)=>{
    try{
     const {id} = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

     const batch = await Batch.findById(id);

     if(!batch){
        return res.status(404).json({
            message: "batch not found"
        })
     }

      res.status(200).json({
           batch
     })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}    

// update batch
export const updateBatch = async(req,res)=>{
    try{
        const {id}= req.params;

         if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

        const batch = await Batch.findByIdAndUpdate(
            id, 
            req.body,
            {
                new : true,
                runValidators: true
            }).populate("medicineId")

        if (!batch) {
            return res.status(404).json({
                message: "Batch not found"
            });
        }

        res.status(200).json({
            message: "Batch updated successfully",
            batch
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//delete batch
export const deleteBatch = async(req,res)=>{
    try{
        const {id} = req.params;

         if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid medicine ID"
            });
        }

        const batch = Batch.findByIdAndDelete(id);
        if(!batch){
            return res.status(404).json({
                message: "Batch not found"
            })
        }

        res.status(200).json({
            message : "Batch Deleted successfull"
        })
    }catch(error){
        res.status(500).json({
            message : error.message
        })
    }
}

export const getExpiryAlerts = async (req,res)=>{
    try{
        const today = new Date();

        const fourMonthLater = new Date();
        fourMonthLater.setMonth(fourMonthLater.getMonth()+4);

        const expiryAlerts = await Batch.find({
            expiryDate: {
                $gte: today,
                $lte: fourMonthLater
            }
        }).populate("medicineId")

          res.status(200).json({
            count: expiryAlerts.length,
            expiryAlerts
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}
        