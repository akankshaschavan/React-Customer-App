import { useState } from "react";
import CustomerForm from "../components/CustomerForm";
import { searchCustomer, updateCustomer } from "../api/customerApi";

export default function UpdateCustomer() {
  const [idInput, setIdInput] = useState("");
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleFetch = async (e) => {
    e?.preventDefault();
    const id = idInput.trim();
    if (!id) {
      setMessage({ type: "error", text: "Enter a customer ID." });
      setCustomer(null);
      return;
    }
    setMessage(null);
    setLoading(true);
    setCustomer(null);
    try {
      const res = await searchCustomer(id);
      const data = res.data;
      if (data) {
        setCustomer(data);
      } else {
        setMessage({ type: "error", text: "Customer not found." });
      }
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Failed to load customer.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (payload) => {
    if (!customer?.id) return;
    setMessage(null);
    setLoading(true);
    try {
      await updateCustomer(customer.id, payload);
      setMessage({ type: "success", text: "Customer updated successfully." });
      setCustomer((c) => (c ? { ...c, ...payload } : null));
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Failed to update customer.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Update Customer
        </h2>
        <form onSubmit={handleFetch} className="mb-6">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label
                htmlFor="update-id"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Customer ID
              </label>
              <input
                id="update-id"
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
              className="px-4 py-2 bg-slate-700 text-white rounded-lg font-medium hover:bg-slate-800 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 transition disabled:opacity-50"
            >
              Load
            </button>
          </div>
        </form>
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {message.text}
          </div>
        )}
        {customer && (
          <CustomerForm
            initialData={customer}
            onSubmit={handleSubmit}
            submitLabel="Update Customer"
            disabled={loading}
          />
        )}
      </div>
    </div>
  );
}
