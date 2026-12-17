import StatCard from "../components/dashboard/StatCard";
import AlertCard from "../components/dashboard/AlertCard";
import LowStockCard from "../components/dashboard/LowStockCard";
import { Pill, Package, AlertTriangle, CalendarClock } from "lucide-react";

import { useState, useEffect } from "react";
import api from "../services/api";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [expiryAlerts, setExpiryAlerts] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  console.log(lowStock);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/medicines/dashboard-summary");
        setDashboardData(response.data);

        const expiryResponse = await api.get("/batches/expiry-alerts");
        setExpiryAlerts(expiryResponse.data.expiryAlerts);

        const lowStockResponse = await api.get("/medicines/low-stock");
        setLowStock(lowStockResponse.data.lowStock);
      } catch (error) {
        console.error("Error fetching dashboard:", error);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-(--text-primary)">Dashboard</h1>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Welcome back! Here's your pharmacy overview
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title={"Total Medicines"}
          value={dashboardData?.totalMedicines ?? 0}
          icon={<Pill size={22} />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title={"Total Stock"}
          value={dashboardData?.totalStock ?? 0}
          icon={<Package size={22} />}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title={"Low Stock"}
          value={dashboardData?.lowStockCount ?? 0}
          icon={<AlertTriangle size={22} />}
          color="bg-orange-100 text-orange-600"
        />

        <StatCard
          title={"Expiring soon"}
          value={dashboardData?.expiryCount ?? 0}
          icon={<CalendarClock size={22} />}
          color="bg-red-100 text-red-600"
        />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-(--text-primary)">
              Expiry Alerts
            </h2>
            <span className="text-sm text-(--primary) font-medium">
              View All
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {expiryAlerts.map((alert) => (
              <AlertCard
                key={alert._id}
                name={alert.medicineId.name}
                batchNumber={alert.batchNumber}
                expiryDate={alert.expiryDate}
                quantity={alert.quantity}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-(--text-primary)">
              Low Stock Medicines
            </h2>

            <span className="text-sm text-(--primary) font-medium">
              View All
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {lowStock.map((medicine) => (
              <LowStockCard
                key={medicine.medicineId}
                name={medicine.name}
                totalStock={medicine.totalStock}
                minimumStock={medicine.minimumStock}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
