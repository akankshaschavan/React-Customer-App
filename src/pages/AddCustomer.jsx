import { useState, useRef } from "react";
import CustomerForm from "../components/CustomerForm";
import { addCustomer } from "../api/customerApi";

export default function AddCustomer() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const formResetRef = useRef(null);

  const handleSubmit = async (payload) => {
    setError(null);
    setSuccess(false);
    setLoading(true);

    const sendPayload = {
      id: Number(payload.id),
      name: String(payload.name ?? "").trim(),
      mob: String(payload.mob ?? "").trim(),
      address: String(payload.address ?? "").trim(),
      total: Number(payload.total),
    };
    console.log("Sending payload:", sendPayload);

    try {
      await addCustomer(sendPayload);
      setSuccess(true);
      if (typeof formResetRef.current === "function") {
        formResetRef.current();
      }
    } catch (err) {
      console.log(err.response);
      setError(
        err.response?.data?.message ||
          (err.response?.data != null
            ? JSON.stringify(err.response?.data)
            : null) ||
          err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-xl p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Add Customer
        </h2>

        {success && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-green-50 text-green-800 border border-green-200"
          >
            Customer added successfully.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-red-50 text-red-800 border border-red-200"
          >
            {error}
          </div>
        )}

        <CustomerForm
          onSubmit={handleSubmit}
          submitLabel="Add Customer"
          disabled={loading}
          resetRef={formResetRef}
          includeId={true}
        />
      </div>
    </div>
  );
}
