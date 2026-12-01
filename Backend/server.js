import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()

const app = express();

app.use(cors())

app.use(express.json())

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Connection successfull");
}).catch((error)=>{
    console.log("Connection failed", error);
})

app.listen(3000,()=>{
 console.log("Server Running Successfully");
})


