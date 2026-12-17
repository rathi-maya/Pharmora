import {React, useState, useEffect} from "react";
import api from "../services/api";
import { PackageX, AlertTriangle, ClipboardList } from "lucide-react";
import Loading from "../components/common/Loading";

function LowStock() {

  const [lowStockMedicines, setLowStockMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  useEffect(()=>{
    const fetchLowStock = async()=>{
      try{
        setLoading(true);
        setError(false);

        const response = await api.get("/medicines/low-stock");
        setLowStockMedicines(response.data.lowStock);
      }catch(error){
        console.log("Error fetching low stock medicines:", error)
        setError(true);
      }finally{
        setLoading(false)
      }
    }
    fetchLowStock();
  },[])

  const outOfStockCount = lowStockMedicines.filter((medicine)=> medicine.totalStock === 0).length;

  const criticalCount = lowStockMedicines.filter((medicine)=>
  medicine.totalStock > 0 && medicine.totalStock <= medicine.minimumStock*0.5).length;

  const totalAffectedCount = lowStockMedicines.length;
  return (
    <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold tracking-wider text-(--danger)">ALERTS</p>
            <h1 className="mt-2 text-2xl font-bold text-(--text-primary) ">Low Stock</h1>
            <p className="mt-1 text-sm text-(--text-secondary)">Medicines that have fallen at or below their minimum stock levels.</p>
          </div>

          {/* card */}
             <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

              {/* out of stock */}
           <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-100">
             <PackageX className="text-(--danger)" size={25}></PackageX>
             </div>
             <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
              {outOfStockCount}
             </h2>
             <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
            OUT OF STOCK
          </p>
          </div>

              {/* Critical stock */}
             <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100">
             <AlertTriangle className="text-(--warning)" size={25}></AlertTriangle></div>
             <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
              {criticalCount}
             </h2>
             <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
             CRITICAL (≤50% MIN)
          </p>
          </div>

                   {/* Totally affected */}
            <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100">
             <ClipboardList className="text-(--text-secondary)" size={25}></ClipboardList></div>
             <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
              {totalAffectedCount}
             </h2>
             <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
            TOTAL AFFECTED
          </p>
          </div>
    </div>
{/* 
     low stock list */}
     <div className="rounded-xl border border-(--border) bg-(--surface)">
      <div className="mb-6 px-6 pt-6">
          <h2 className="text-lg font-semibold text-(--text-primary)">Low Stock Items</h2>
          <p className="mt-1 text-sm text-(--text-secondary)"> Medicines that need stock replenishment.</p>
          </div>
          <div className="overflow-x-auto">
             
<table className="w-full table-fixed text-left">

  <thead>
    <tr className="border-b border-(--border) text-xs uppercase tracking-wider text-(--text-secondary)">
      <th className="w-[24%] px-5 py-4">Medicine</th>
      <th className="w-[18%] px-5 py-4">Category</th>
      <th className="w-[20%] px-5 py-4">Current Stock</th>
      <th className="w-[22%] px-5 py-4">Minimum Stock</th>
      <th className="w-[16%] px-5 py-4">Status</th>
    </tr>
  </thead>

  <tbody  className="divide-y divide-(--border)">
    {loading ? (
    <tr>
      <td colSpan="5">
    <Loading message="Loading low stock medicines..." />
  </td>
    </tr>
  ) : error ? (
    <tr>
      <td colSpan="5">
    <ErrorMessage message="Failed to load low stock medicines." />
  </td>
    </tr>
  ) : lowStockMedicines.length === 0 ? (
    <tr>
      <td colSpan="5" className="py-8 text-center text-(--text-secondary)">
        No low stock medicines found.
      </td>
    </tr>
  ) : (
   lowStockMedicines.map((medicine)=>(
    <tr   className="hover:bg-(--background) transition-colors" key={medicine.medicineId}>
       <td className="w-[24%] px-5 py-4 text-sm font-medium text-(--text-primary)">
        {medicine.name}
      </td>

      <td className="w-[18%] px-5 py-4 text-sm text-(--text-secondary)">
        {medicine.category}
      </td>

      <td className="w-[20%] px-5 py-4 text-sm font-semibold text-(--text-primary)">
        {medicine.totalStock}
      </td>

      <td className="w-[22%] px-5 py-4 text-sm text-(--text-secondary)">
        {medicine.minimumStock}
      </td>

      <td className="w-[16%] px-5 py-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            medicine.totalStock === 0
              ? "bg-red-100 text-red-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {medicine.totalStock === 0 ? "Out of Stock" : "Critical"}
        </span>
      </td>
    </tr>
   ))
   )}
  </tbody>

</table>

          </div>
     </div>
    </div>
  );
}

export default LowStock;
