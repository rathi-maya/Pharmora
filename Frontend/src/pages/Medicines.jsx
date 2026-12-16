import React from "react";
import { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [stockSummary, setStockSummary] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await api.get("/medicines");
        setMedicines(response.data.medicines);

        const stockResponse = await api.get("/medicines/stock-summary");
        setStockSummary(stockResponse.data.stockSummary);
      } catch (error) {
        console.log("Error fetching medicines: ", error);
      }
    };
    fetchMedicines();
  }, []);

  const filteredMedicines = medicines.filter((medicine) => {
  const matchesSearch = medicine.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    medicine.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-(--text-primary)">
          All Medicines
        </h1>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Manage your pharamacy medicines and stock
        </p>
        <div className="py-5 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Medicines"
            className="w-full rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-(--primary)"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none"
          >
            <option value="All">All Categories</option>
            <option value="general">General</option>
            <option value="alergy">Allergy</option>
          </select>
        </div>
        <div className="overflow-x-auto rounded-xl border border-(--border) bg-(--surface)">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-(--text-secondary)">
              <tr>
                <th className="p-4">Medicine Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Manufacturer</th>
                <th className="p-4">Minimum Stock</th>
                <th className="p-4">Total Stock</th>
                <th className="p-4">Actions</th>
              </tr>
              {/* actually medicines */}
              {filteredMedicines.map((medicine) => (
                <tr key={medicine._id} className="border-t border-(--border)">
                  <td className="p-4 font-medium text-(--text-primary)">
                    {medicine.name}
                  </td>
                  <td className="p-4">{medicine.category}</td>
                  <td className="p-4">{medicine.manufacturer}</td>
                  <td className="p-4">{medicine.minimumStock}</td>
                  <td className="p-4">
                    {stockSummary.find(
                      (stock) => stock.medicineId === medicine._id,
                    )?.totalStock ?? 0}
                  </td>
                  <td className="p-4">
                    <button onClick={()=> navigate(`/medicines/edit/${medicine._id}`)  
                  }
                
                    className="text-(--primary)">Edit</button>
                  </td>
                </tr>
              ))}
            </thead>

          </table>
        </div>
      </div>
    </div>
  );
}

export default Medicines;
