import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"

import medicineRoutes from "./routes/medicineRoutes.js";
import batchRoutes from "./routes/batchRoutes.js";
import importRoutes from "./routes/importRoutes.js";

dotenv.config()

const app = express();

app.use(cors())

app.use(express.json())

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Connection successfull");
}).catch((error)=>{
    console.log("Connection failed", error);
})

app.use("/api/medicines", medicineRoutes);

app.use("/api/batches", batchRoutes)

app.use("/api/import", importRoutes);

app.listen(5000, '0.0.0.0', ()=>{
 console.log("Server Running Successfully");
})


