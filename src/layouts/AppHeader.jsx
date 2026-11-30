import { Link, NavLink } from "react-router";
import { NAV_LINKS } from "../vars/navLinks";
import { ThemeSwitcher } from "../components/ThemeSwitcher";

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
            {/* 2. Navigazione centrale, dinamica */}
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  aria-label={link.label}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center gap-0.5 text-sm text-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:text-ink ${
                      isActive
                        ? "font-bold text-primary decoration-2"
                        : "font-medium text-ink/60 hover:text-ink"
                    }`
                  }
                >
                  <span
                    aria-hidden="true"
                    className="block md:hidden lg:block h-8 w-8 bg-current"
                    style={{
                      maskImage: `url(${link.icon})`,
                      WebkitMaskImage: `url(${link.icon})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                    }}
                  />
                  <span className="hidden md:inline">{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {/* 3. Azioni a destra: Switcher tema */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
