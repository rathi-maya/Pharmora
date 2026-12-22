import mongoose from "mongoose"

const medicineSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
      category: {
        type: String,
        required: true
    },
    manufacturer: {
        type: String,
        default: ""
    },
    minimumStock: {
        type: Number,
        default: 10,
        min: 0
    }
})


const Medicine = mongoose.model("Medicine", medicineSchema);

export default Medicine;