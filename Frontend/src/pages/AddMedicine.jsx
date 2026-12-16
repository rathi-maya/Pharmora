import { useState, useEffect } from "react";
import api from "../services/api";
import {useParams} from "react-router-dom"

function AddMedicine() {

  const [formData, setFormData] = useState({
  name: "",
  category: "",
  manufacturer: "",
  batchNumber: "",
  quantity: "",
  expiryDate: ""
});

const { id } = useParams();

useEffect(()=>{
  if(id){
    const fetchMedicine = async()=>{
        try {
        const response = await api.get(`/medicines/${id}`);

        const medicine = response.data.medicine;
        
        setFormData((prev)=>({
          ...prev,
          name: medicine.name,
          category: medicine.category,
          manufacturer: medicine.manufacturer,
        }))

    }catch(error){
 console.error("Error fetching medicine:", error);
    }
  }
  fetchMedicine()
}
}, [id])

const handleSubmit = async(e)=>{
  e.preventDefault();

  
  if (
  !formData.name.trim() ||
  !formData.category ||
  !formData.manufacturer.trim() ||
  (!id && (
  !formData.batchNumber.trim() ||
  !formData.expiryDate ||
  formData.quantity === "" ||
  Number(formData.quantity) <= 0
  ))

  
) {
  alert("Please fill all fields with valid values");
  return;
}

try{

  if(id){
    await api.put(`/medicines/${id}`,{
      name: formData.name,
      category: formData.category,
      manufacturer: formData.manufacturer
    })
      alert("Medicine updated successfully!");
  }
  else{
  const response = await api.get("/medicines");

  const existingMedicine = response.data.medicines.find((medicine)=>
    medicine.name.trim().toLowerCase()===formData.name.trim().toLowerCase()
  )
  let medicineId;
  if(existingMedicine){
      medicineId = existingMedicine._id;
  }else{
    const medicineResponse = await api.post("/medicines",{
      name: formData.name,
      category: formData.category,
      manufacturer: formData.manufacturer
    })

    medicineId = medicineResponse.data.medicine._id;
  }

  const batchResponse = await api.post("/batches", {
  medicineId,
  batchNumber: formData.batchNumber,
  quantity: Number(formData.quantity),
  expiryDate: formData.expiryDate
})
alert("Medicine added successfully!");

setFormData({
  name: "",
  category: "",
  manufacturer: "",
  batchNumber: "",
  quantity: "",
  expiryDate: ""
});
  }
}catch(error){
  console.error("Error adding medicine: ", error);
  alert("Failed to add Medicine. Please try again")
}
}

  return (
    <div className="">
      <h1 className="text-3xl font-bold text-(--text-primary)">{id ? "Edit Medicine" : "Add Medicine"}</h1>
      <p className="mt-1 text-sm text-(--text-secondary)">
        {id? "Update the medicine details in your inventory" : "Add a new medicine to your inventory"}
      </p>
      <div className="mt-8 max-w-2xl rounded-xl border border-(--border) bg-(--surface) p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              className="mb-2 block text-sm font-medium
                text-(--text-primary)"
            >
              Medicine Name
            </label>
            <input
              type="text"
              placeholder="Enter medicine name"
              value={formData.name}
              onChange={(e)=> setFormData({...formData, name: e.target.value})}
              className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
            />
          </div>
          
               {/* manufacturer */}
          <div>
            <label className="mb-2 block text-sm font-medium text-(--text-primary)">
              Manufacturer
            </label>

            <input
              type="text"
              placeholder="Enter manufacturer name"
              value={formData.manufacturer}
              onChange={(e)=>{
                setFormData({...formData, manufacturer: e.target.value})
              }}
              className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
            />
          </div>
          
          {id!==undefined && (
                   <div>
            <label className="mb-2 block text-sm font-medium text-(--text-primary)">
              Category
            </label>

            <select className="w-full rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-(--primary)"
            value={formData.category}
            onChange={(e)=>{
              setFormData({...formData, category: e.target.value})
            }}
            >
              <option value="">Select category</option>
              <option value="general">General</option>
              <option value="alergy">Allergy</option>
            </select>
          </div>
          )}
          {/* Batch details */}

          {id=== undefined && (
          <div className="border-t border-(--border) pt-5">
            
            <h2 className="text-lg font-semibold text-(--text-primary)">
              Batch Details
            </h2>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Enter the details of the medicine batch.
            </p>

            {/* batch number */}
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Batch Number
                </label>

                <input
                  type="text"
                  placeholder="Enter batch number"
                  value={formData.batchNumber}
                  onChange={(e)=>{
                    setFormData({...formData, batchNumber: e.target.value})
                  }}
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>

              {/* Quantity */}
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Quantity
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="Enter quantity"
                  value={formData.quantity}
                  onChange={(e)=>{
                    setFormData({...formData, quantity:e.target.value})
                  }}
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>

              {/* Expiry Date */}
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Expiry Date
                </label>

                <input
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e)=>{
                    setFormData({...formData, expiryDate: e.target.value})
                  }}
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>
              

              {/* category */}
              <div>
            <label className="mb-2 block text-sm font-medium text-(--text-primary)">
              Category
            </label>

            <select className="w-full rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-(--primary)"
            value={formData.category}
            onChange={(e)=>{
              setFormData({...formData, category: e.target.value})
            }}
            >
              <option value="">Select category</option>
              <option value="general">General</option>
              <option value="alergy">Allergy</option>
            </select>
          </div>
            </div>
            </div>
                )}

       {/* button */}
            <div className="flex items-center gap-3 border-t border-(--border) pt-5">
  <button
    type="submit"
    className="rounded-lg bg-(--primary) px-6 py-3 text-sm font-medium text-white hover:bg-(--primary-hover)"
  >
    {id? "Update Medicine" : "Add Medicine"}
  </button>

  <button
    type="reset"
    className="rounded-lg border border-(--border) px-6 py-3 text-sm font-medium text-(--text-secondary) hover:bg-(--background)"
  >
    Reset
  </button>
</div>
           </form>
          </div>

       
      
    </div>
  );
}

export default AddMedicine;
