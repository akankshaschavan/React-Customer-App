import { useState, useEffect } from "react";
import CustomerTable from "../components/CustomerTable";
import { getAllCustomers } from "../api/customerApi";

export default function ViewCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getAllCustomers()
      .then((res) => {
        if (!cancelled) {
          const data = res.data;
          setCustomers(Array.isArray(data) ? data : data?.data ?? []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.response?.data?.error ||
              err.message ||
              "Failed to load customers."
          );
          setCustomers([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          View Customers
        </h2>
        {loading && <p className="text-slate-500 py-8">Loading customers…</p>}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-800 border border-red-200">
            {error}
          </div>
        )}
        {!loading && !error && <CustomerTable customers={customers} />}
      </div>
    </div>
  );
}
