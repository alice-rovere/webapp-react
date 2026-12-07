import { NavLink } from "react-router";
import { NAV_LINKS } from "../data/navLinks";
import { useAuth0 } from "@auth0/auth0-react";
import Logo from "../components/ui/Logo";
// Header classico da tablet in su; su mobile la nav si sposta fissa in basso (bottom navigation bar). Non essendoci la classe sm, rimane invisibile su device piccoli.
export default function AppHeader() {
  const { isAuthenticated } = useAuth0();
  // Se l'utente non è loggato, visibleLinks contiene solo i NavLink pubblici; se utente è loggato, vedrà sia quelli pubblici sia quelli protetti.
  const visibleLinks = NAV_LINKS.filter(
    (link) => !link.auth || isAuthenticated,
  );

  return (
    <header className="md:sticky md:top-0 md:z-20 md:shrink-0 md:bg-header md:border-b md:border-ink/10">
      <div className="app-container md:h-18 md:flex md:items-center md:justify-between md:gap-4">
        <Logo className="hidden md:flex" />
        {/* nel md+ static annulla il fixed e il bottom. la nav torna nell'header */}
        <nav className="fixed bottom-0 inset-x-0 z-20 bg-header border-t border-ink/10 py-1.5 md:static md:inset-auto md:border-t-0 md:bg-transparent md:py-0">
          {/*da mobile x colonne(in base al numero di NAV_LINK), md+ flexa */}
          <ul className="flex items-center justify-around md:justify-start md:gap-6">
            {visibleLinks.map((link) => (
              <li key={link.id} className="flex justify-center">
                <NavLink
                  to={link.path}
                  aria-label={link.label}
                  className={({ isActive }) =>
                    `relative group flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-md transition-opacity focus-ring ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-100"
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
                    className="text-[11px] font-medium text-ink md:tooltip-bottom"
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

// classe group di tailwind crea un segnaposto, che fa reagire un elemento figlio quando utente interagisce con genitore. inserito nello Navlink, in modo che all'hover si veda il tooltip, grazie alla classe group-hover dello span.
// • group = va sempre sul contenitore esterno (chi subisce l'azione dell'utente).
// • group-hover:... = va sempre sull'elemento interno (chi deve cambiare aspetto di conseguenza).
