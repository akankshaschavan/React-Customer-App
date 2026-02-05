import { useState } from "react";
import { searchCustomer } from "../api/customerApi";

export default function SearchCustomer() {
  const [idInput, setIdInput] = useState("");
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    const id = idInput.trim();
    if (!id) {
      setMessage({ type: "error", text: "Enter a customer ID." });
      setCustomer(null);
      return;
    }
    setMessage(null);
    setCustomer(null);
    setLoading(true);
    try {
      const res = await searchCustomer(id);
      const data = res.data;
      setCustomer(data ?? null);
      if (!data) setMessage({ type: "error", text: "Customer not found." });
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Failed to search customer.",
      });
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Search Customer
        </h2>
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label
                htmlFor="search-id"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Customer ID
              </label>
              <input
                id="search-id"
                type="text"
                value={idInput}
                onChange={(e) => setIdInput(e.target.value)}
                disabled={loading}
                className="w-40 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="e.g. 1"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50"
            >
              Search
            </button>
          </div>
        </form>
        {message && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-800 border border-red-200">
            {message.text}
          </div>
        )}
        {loading && <p className="text-slate-500">Searching…</p>}
        {customer && !loading && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Customer Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-slate-600">ID:</span>
                <p className="text-slate-900">{customer.id}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-600">Name:</span>
                <p className="text-slate-900">{customer.name}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-600">Mobile:</span>
                <p className="text-slate-900">{customer.mob}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-600">Address:</span>
                <p className="text-slate-900">{customer.address}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-slate-600">Total:</span>
                <p className="text-slate-900">
                  {typeof customer.total === "number"
                    ? customer.total.toFixed(2)
                    : customer.total}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
