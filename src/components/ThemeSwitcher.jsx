import { useState, useEffect } from "react";

export function ThemeSwitcher() {
  const [theme, setTheme] = useState("editorial");

  useEffect(() => {
    if (theme === "ocean") {
      document.documentElement.setAttribute("data-theme", "ocean");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "editorial" ? "ocean" : "editorial")}
      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface border border-ink/20 text-ink cursor-pointer"
    >
      Switch Theme
    </button>
  );
}
