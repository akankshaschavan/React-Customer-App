import { useState } from "react";
import { deleteCustomer } from "../api/customerApi";

export default function DeleteCustomer() {
  const [idInput, setIdInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleDelete = async (e) => {
    e.preventDefault();
    const id = idInput.trim();
    if (!id) {
      setMessage({ type: "error", text: "Enter a customer ID." });
      return;
    }
    setMessage(null);
    setLoading(true);
    try {
      await deleteCustomer(id);
      setMessage({ type: "success", text: "Customer deleted successfully." });
      setIdInput("");
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Failed to delete customer.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Delete Customer
        </h2>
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
        <form onSubmit={handleDelete} className="flex flex-wrap items-end gap-3">
          <div>
            <label
              htmlFor="delete-id"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Customer ID
            </label>
            <input
              id="delete-id"
              type="text"
              value={idInput}
              onChange={(e) => setIdInput(e.target.value)}
              disabled={loading}
              className="w-40 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="e.g. 1"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition disabled:opacity-50"
          >
            Delete
          </button>
        </form>
      </div>
    </div>
  );
}
