import { Link, NavLink } from "react-router";
import { NAV_LINKS } from "../vars/navLinks";
import { ThemeSwitcher } from "../components/ThemeSwitcher";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 shrink-0 bg-header border-b border-ink/10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* 1. Logo (testuale per ora) */}
        <Link
          to="/"
          className="text-lg font-extrabold tracking-tight text-primary"
        >
          Logo del sito{" "}
        </Link>
        <nav>
          <ul className="flex items-center gap-6">
            {/* 2. Navigazione centrale, dinamica */}
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${
                      isActive
                        ? "font-bold text-primary underline underline-offset-4 decoration-2"
                        : "font-medium text-ink/75 hover:text-ink"
                    }`
                  }
                >
                  {link.label}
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
