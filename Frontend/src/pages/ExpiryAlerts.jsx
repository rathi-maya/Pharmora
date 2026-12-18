import { AlertTriangle, CalendarClock } from "lucide-react";
import { useEffect, useState } from "react";
import Loading from "../components/common/Loading";

import api from "../services/api";

function ExpiryAlerts() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expiryAlerts, setExpiryAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchExpiryAlert = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await api.get("/batches/expiry-alerts");
        setExpiryAlerts(response.data.expiryAlerts);
      } catch (error) {
        console.error("Error fetching expiry alerts: ", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchExpiryAlert();
  }, []);

  const today = new Date();
  const getDaysRemaining = (expiryDate) => {
    const expiry = new Date(expiryDate);

    const todayDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const expiryDay = new Date(
      expiry.getFullYear(),
      expiry.getMonth(),
      expiry.getDate(),
    );

    return Math.ceil((expiryDay - todayDate) / (1000 * 60 * 60 * 24));
  };

  const criticalCount = expiryAlerts.filter((batch) => {
    const days = getDaysRemaining(batch.expiryDate);
    return days >= 0 && days <= 30;
  }).length;

  const warningCount = expiryAlerts.filter((batch) => {
    const days = getDaysRemaining(batch.expiryDate);
    return days >= 31 && days <= 60;
  }).length;

  const upcomingCount = expiryAlerts.filter((batch) => {
    const days = getDaysRemaining(batch.expiryDate);
    return days >= 61 && days <= 120;
  }).length;

  const filteredAlerts = expiryAlerts.filter((batch) => {
  const days = getDaysRemaining(batch.expiryDate);

  if (activeFilter === "Critical") {
    return days >= 0 && days <= 30;
  }

  if (activeFilter === "Warning") {
    return days >= 31 && days <= 60;
  }

  if (activeFilter === "Upcoming") {
    return days >= 61 && days <= 120;
  }

  return days >= 0 && days <= 120;


})

  const getExpiryStatus = (expiryDate) => {
  const days = getDaysRemaining(expiryDate);

  if (days <= 30) return "Critical";
  if (days <= 60) return "Warning";
  return "Upcoming";
  }
  
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold tracking-wider text-(--danger)">
          ALERTS
        </p>
        <h1 className="mt-2 text-2xl font-bold text-(--text-primary) ">
          Expiry Alerts
        </h1>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Medicines expiring within the next 90 days
        </p>
      </div>

      {/* summary card */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* critical */}
        <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-100">
            <AlertTriangle
              className="text-(--danger)"
              size={25}
            ></AlertTriangle>
          </div>
          <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
            {criticalCount}
          </h2>
          <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
            CRITICAL (≤30 DAYS)
          </p>
        </div>

        {/* warning */}
        <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100">
            <AlertTriangle
              className="text-(--warning)"
              size={25}
            ></AlertTriangle>
          </div>
          <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
            {warningCount}
          </h2>
          <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
            WARNING (31–60 DAYS)
          </p>
        </div>

        {/* upcoming */}
        <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100">
            <CalendarClock className="text-blue-600" size={24} />
          </div>
          <h2 className="mt-5 text-3xl font-bold text-(--text-primary)">
            {upcomingCount}
          </h2>
          <p className="mt-2 text-xs font-semibold tracking-wider text-(--text-secondary)">
            UPCOMING (61–120 DAYS)
          </p>
        </div>
      </div>

      {/* Expiring Medicines */}
      <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-(--text-primary)">
            Expiring Medicines
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter("All")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                activeFilter === "All"
                  ? "bg-(--primary) text-white"
                  : "border border-(--border) text-(--text-secondary)"
              }`}
            >
              All
            </button>

            <button
  onClick={() => setActiveFilter("Critical")}
 className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
  activeFilter === "Critical"
    ? "bg-(--primary) text-white"
    : "border border-(--border) bg-(--surface) text-(--text-secondary)"
}`}
>
  Critical
</button>

            <button
  onClick={() => setActiveFilter("Warning")}
  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
  activeFilter === "Warning"
    ? "bg-(--primary) text-white"
    : "border border-(--border) bg-(--surface) text-(--text-secondary)"
}`}
>
  Warning
</button>

            <button className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
  activeFilter === "Upcoming"
    ? "bg-(--primary) text-white"
    : "border border-(--border) bg-(--surface) text-(--text-secondary)"
}`} onClick={() => setActiveFilter("Upcoming")}>
              Upcoming
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-(--border) text-left">
                <th className="w-[25%] px-4 py-4 text-xs font-semibold text-(--text-secondary)">
                  MEDICINE
                </th>

                <th className="w-[20%] px-4 py-4 text-xs font-semibold text-(--text-secondary)">
                  BATCH NUMBER
                </th>

                <th className="w-[15%] px-4 py-4 text-xs font-semibold text-(--text-secondary)">
                  QUANTITY
                </th>

                <th className="w-[20%] px-4 py-4 text-xs font-semibold text-(--text-secondary)">
                  EXPIRY DATE
                </th>

                <th className="w-[20%] px-4 py-4 text-xs font-semibold text-(--text-secondary)">
                  STATUS
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5">
                    <Loading message="Loading expiry alerts..." />
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="5">
                    <ErrorMessage message="Failed to load expiry alerts." />
                  </td>
                </tr>
              ) : filteredAlerts.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="py-8 text-center text-sm text-(--text-secondary)"
                  >
                    No expiry alerts found.
                  </td>
                </tr>
              ) : (
                filteredAlerts.map((batch) => (
                  <tr
                    key={batch._id}
                    className="border-b border-(--border) hover:bg-(--background)"
                  >
                    <td className="px-4 py-4 text-sm font-medium text-(--text-primary)">
                      {batch.medicineId.name}
                    </td>

                    <td className="px-4 py-4 text-sm text-(--text-secondary)">
                      {batch.batchNumber}
                    </td>

                    <td className="px-4 py-4 text-sm text-(--text-primary)">
                      {batch.quantity}
                    </td>

                    <td className="px-4 py-4 text-sm text-(--text-secondary)">
                      {new Date(batch.expiryDate).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-4 py-4">
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      getExpiryStatus(batch.expiryDate) === "Critical"
        ? "bg-red-100 text-red-700"
        : getExpiryStatus(batch.expiryDate) === "Warning"
          ? "bg-amber-100 text-amber-700"
          : "bg-blue-100 text-blue-700"
    }`}
  >
    {getExpiryStatus(batch.expiryDate)}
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


export default ExpiryAlerts;
