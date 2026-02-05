import { Link } from "react-router-dom";

export default function Welcome() {
  const actions = [
    {
      to: "/add",
      label: "Add Customer",
      desc: "Create a new customer record",
      color: "green",
    },
    {
      to: "/view",
      label: "View Customers",
      desc: "See all customers",
      color: "blue",
    },
    {
      to: "/update",
      label: "Update Customer",
      desc: "Edit an existing customer",
      color: "amber",
    },
    {
      to: "/delete",
      label: "Delete Customer",
      desc: "Remove a customer by ID",
      color: "red",
    },
    {
      to: "/search",
      label: "Search Customer",
      desc: "Find customer by ID",
      color: "purple",
    },
  ];

  const colorClasses = {
    green:
      "bg-green-100 hover:bg-green-200 text-green-800",
    blue:
      "bg-blue-100 hover:bg-blue-200 text-blue-800",
    amber:
      "bg-amber-100 hover:bg-amber-200 text-amber-800",
    red:
      "bg-red-100 hover:bg-red-200 text-red-800",
    purple:
      "bg-purple-100 hover:bg-purple-200 text-purple-800",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-12 text-center border border-slate-100">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">
            Customer Management System
          </h1>
          <p className="text-slate-600 mt-4 text-lg">
            Modern Customer CRUD Dashboard
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {actions.map(({ to, label, desc, color }) => (
              <Link
                key={to}
                to={to}
                className={`${colorClasses[color]} rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-6 font-semibold text-lg block text-left`}
              >
                <span className="block">{label}</span>
                <span className="block text-sm font-normal mt-2 opacity-90">
                  {desc}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
