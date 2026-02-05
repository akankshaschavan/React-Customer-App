import { useState } from "react";

const initialValues = { id: "", name: "", mob: "", address: "", total: "" };

export default function CustomerForm({
  initialData = null,
  onSubmit,
  submitLabel = "Submit",
  disabled = false,
  resetRef,
  includeId = false,
}) {
  const [form, setForm] = useState(() =>
    initialData
      ? {
          id: initialData.id != null ? String(initialData.id) : "",
          name: initialData.name ?? "",
          mob: initialData.mob ?? "",
          address: initialData.address ?? "",
          total: initialData.total != null ? String(initialData.total) : "",
        }
      : { ...initialValues }
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (includeId) {
      if (form.id === "" || form.id === undefined) next.id = "ID is required";
      else {
        const idNum = Number(form.id);
        if (!Number.isFinite(idNum) || idNum < 0)
          next.id = "ID must be a valid number";
      }
    }
    if (!form.name?.trim()) next.name = "Name is required";
    if (!form.mob?.trim()) next.mob = "Mobile number is required";
    else if (form.mob.length < 10)
      next.mob = "Mobile must be at least 10 characters";
    if (!form.address?.trim()) next.address = "Address is required";
    if (form.total === "" || form.total === undefined)
      next.total = "Total is required";
    else {
      const totalNum = Number(form.total);
      if (!Number.isFinite(totalNum) || totalNum < 0)
        next.total = "Total must be a valid number";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const resetForm = () => {
    setForm(
      initialData
        ? {
            id: initialData.id != null ? String(initialData.id) : "",
            name: initialData.name ?? "",
            mob: initialData.mob ?? "",
            address: initialData.address ?? "",
            total: String(initialData.total ?? ""),
          }
        : { ...initialValues }
    );
    setErrors({});
  };

  if (resetRef) resetRef.current = resetForm;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      name: form.name.trim(),
      mob: form.mob.trim(),
      address: form.address.trim(),
      total: Number(form.total),
    };
    if (includeId && form.id !== "" && form.id !== undefined) {
      payload.id = Number(form.id);
    }
    console.log("Sending payload:", payload);
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-white shadow rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {includeId && (
            <div>
              <label
                htmlFor="id"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                ID
              </label>
              <input
                id="id"
                name="id"
                type="number"
                min="0"
                value={form.id}
                onChange={handleChange}
                disabled={disabled}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-slate-100"
                placeholder="e.g. 1"
              />
              {errors.id && (
                <p className="mt-1 text-sm text-red-600">{errors.id}</p>
              )}
            </div>
          )}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              disabled={disabled}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-slate-100"
              placeholder="Customer name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="mob"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Mobile
            </label>
            <input
              id="mob"
              name="mob"
              type="text"
              value={form.mob}
              onChange={handleChange}
              disabled={disabled}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-slate-100"
              placeholder="At least 10 characters"
            />
            {errors.mob && (
              <p className="mt-1 text-sm text-red-600">{errors.mob}</p>
            )}
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="address"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Address
          </label>
          <input
            id="address"
            name="address"
            type="text"
            value={form.address}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-slate-100"
            placeholder="Address"
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">{errors.address}</p>
          )}
        </div>
        <div className="mt-4 max-w-xs">
          <label
            htmlFor="total"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Total
          </label>
          <input
            id="total"
            name="total"
            type="number"
            min="0"
            step="0.01"
            value={form.total}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:bg-slate-100"
            placeholder="0"
          />
          {errors.total && (
            <p className="mt-1 text-sm text-red-600">{errors.total}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <button
            type="submit"
            disabled={disabled}
            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50"
          >
            {submitLabel}
          </button>
          {!initialData && (
            <button
              type="button"
              onClick={resetForm}
              disabled={disabled}
              className="w-full sm:w-auto px-4 py-2 bg-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-300 focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
