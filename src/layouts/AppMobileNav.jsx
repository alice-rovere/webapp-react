import { Link, NavLink } from "react-router";
import { NAV_LINKS } from "../data/navLinks";
import SheepBubbles from "../components/ui/SheepBubbles";
import { useAuth0 } from "@auth0/auth0-react";

export default function AppMobileNav() {
  const { isAuthenticated } = useAuth0();
  return (
    /* Header classico da tablet in su; su mobile la nav si sposta fissa in basso Non essendoci la classe sm, rimane invisibile su device piccoli.*/
    <header className="md:sticky md:top-0 md:z-20 md:shrink-0 md:bg-header md:border-b md:border-ink/10">
      <div className="app-container md:h-18 md:flex md:items-center md:justify-between md:gap-4">
        {/* Logo desktop/tablet */}

        <Link
          to="/"
          className="relative group hidden md:flex items-center gap-2.5 shrink-0 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1"
        >
          <SheepBubbles
            hoverOnly
            count={3}
            className="absolute -top-3 left-0 w-12 h-12"
          />
          <img
            src="/icons/logo.svg"
            alt="DeepSheep Logo"
            className="block h-10 w-auto object-contain"
          />
          <span className="font-bold text-primary text-lg tracking-tight">
            DeepSheep
          </span>
        </Link>

        {/* Navigazione: bottom bar fissa su mobile, inline nell'header su md+ 
          Di base vive in basso ( fixed- bottom inset 0(largo tutto) e z20.) nel md+ static annulla il fixed e il bottom. la nav torna nell'header */}
        <nav className="fixed bottom-0 inset-x-0 z-20 bg-header border-t border-ink/10 py-1.5 md:static md:inset-auto md:border-t-0 md:bg-transparent md:py-0">
          {/*da mobile x colonne(in base al numero di NAV_LINK), md+ flexa */}
          <ul className="flex items-center justify-around md:justify-start md:gap-6">
            {NAV_LINKS.map(
              (link) =>
                (!link.auth || isAuthenticated) && (
                  <li key={link.id} className="flex justify-center">
                    <NavLink
                      to={link.path}
                      aria-label={link.label}
                      className={({ isActive }) =>
                        `relative group flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-md transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? "opacity-100"
                            : "opacity-55 hover:opacity-100"
                        }`
                      }
                    >
                      <img
                        src={link.icon}
                        alt=""
                        aria-hidden="true"
                        className="block h-7 w-7 md:h-8 md:w-8 object-contain"
                      />
                      {/* Su mobile etichetta visibile sotto l'icona; su md+ tooltip all'hover */}
                      <span
                        aria-hidden="true"
                        className="text-[11px] font-medium text-ink md:pointer-events-none md:absolute md:top-full md:mt-1 md:whitespace-nowrap md:rounded-md md:bg-ink md:px-2 md:py-0.5 md:text-xs md:text-surface md:opacity-0 md:transition-opacity md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                      >
                        {link.label}
                      </span>
                    </NavLink>
                  </li>
                ),
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
