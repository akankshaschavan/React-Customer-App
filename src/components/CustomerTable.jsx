export default function CustomerTable({ customers }) {
  if (!customers?.length) {
    return (
      <p className="text-slate-500 text-center py-8">No customers to display.</p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 shadow">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
              ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Mobile
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Address
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Total
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {customers.map((row, i) => (
            <tr
              key={row.id ?? i}
              className={`${
                i % 2 === 0 ? "bg-white" : "bg-slate-50"
              } hover:bg-blue-50 transition-colors`}
            >
              <td className="px-4 py-3 text-sm text-slate-900">{row.id}</td>
              <td className="px-4 py-3 text-sm text-slate-900">{row.name}</td>
              <td className="px-4 py-3 text-sm text-slate-700">{row.mob}</td>
              <td className="px-4 py-3 text-sm text-slate-700">{row.address}</td>
              <td className="px-4 py-3 text-sm text-slate-900">
                {typeof row.total === "number" ? row.total.toFixed(2) : row.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
