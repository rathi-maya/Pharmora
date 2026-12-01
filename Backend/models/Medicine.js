import mongoose from "mongoose"

const medicineSchema = new moongose.Schema({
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
        type: String
    }

})


const Medicine = mongoose.model("Medicine", medicineSchema);

export default Medicine;