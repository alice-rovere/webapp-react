import { useEffect, useState } from "react";
import { getCategories } from "../../../services/diveSiteApi";

// selectedId: null = "Tutte"; onChange riceve l'id scelto (o null)
export default function CategoryFilter({ selectedId, onChange }) {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  // se le categorie falliscono, il catalogo resta usabile senza filtro
  useEffect(() => {
    let isActive = true;
    getCategories()
      .then((data) => {
        if (isActive) setCategories(data);
      })
      .catch((err) => {
        if (isActive) setError(err.message);
      });
    return () => {
      isActive = false;
    };
  }, []);

  if (error) {
    return (
      <p role="alert" className="text-xs font-medium text-accent">
        Filtri non disponibili: {error}
      </p>
    );
  }

  if (categories.length === 0) return null;

  return (
    <select
      aria-label="Filtra per categoria"
      value={selectedId ?? ""}
      onChange={(e) =>
        onChange(e.target.value === "" ? null : Number(e.target.value))
      }
      className="filter-select"
    >
      <option value="">Tutte le categorie</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.name}
        </option>
      ))}
    </select>
  );
}
