import { Link, NavLink } from "react-router";
import { NAV_LINKS } from "../data/navLinks";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 shrink-0 bg-header border-b border-ink/10">
      <div className="app-container h-18 flex items-center justify-between gap-4">
        {/* 1. Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 transition-opacity hover:opacity-80"
        >
          <img
            src="/icons/logo.svg"
            alt="Logo"
            className="block h-10 w-auto object-contain"
          />
        </Link>
        <nav>
          <ul className="flex items-center gap-6">
            {/* 2. Navigazione  dinamica */}
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  aria-label={link.label}
                  className={({ isActive }) =>
                    `relative group flex items-center justify-center p-1.5 rounded-md transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-100"
                    }`
                  }
                >
                  <img
                    src={link.icon}
                    alt=""
                    aria-hidden="true"
                    className="block h-8 w-8 object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full mt-1 whitespace-nowrap rounded-md bg-ink px-2 py-0.5 text-xs font-medium text-surface opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {link.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
