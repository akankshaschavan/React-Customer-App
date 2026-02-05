import { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/view", label: "View" },
  { to: "/add", label: "Add" },
  { to: "/update", label: "Update" },
  { to: "/search", label: "Search" },
  { to: "/delete", label: "Delete" },
];

const baseLinkClass =
  "font-bold text-slate-700 hover:text-blue-900 transition hover:underline underline-offset-4";
const activeLinkClass = "text-blue-900 font-bold underline";
const inactiveLinkClass = "text-slate-700 hover:text-blue-900 font-bold";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 bg-gradient-to-r from-blue-100 via-indigo-100 to-slate-100 backdrop-blur-md border-b border-slate-200 shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="
                w-10 h-10
                rounded-full
                bg-blue-700
                text-white
                flex items-center justify-center
                font-extrabold
                text-lg
                shadow-md
              "
            >
              C
            </div>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-6 items-center">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`md:hidden absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-md ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `py-3 px-2 rounded-lg ${baseLinkClass} ${
                  isActive ? activeLinkClass : inactiveLinkClass
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
