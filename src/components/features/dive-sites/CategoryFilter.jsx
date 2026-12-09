import { useEffect, useState } from "react";
import { getCategories } from "../../../services/diveSiteApi";

// selectedId: null = "Tutte"; onChange riceve l'id scelto (o null)
export default function CategoryFilter({ selectedId, onChange }) {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  // se le categorie falliscono, il catalogo resta usabile senza filtro
  useEffect(() => {
    let isActive = true;
    async function loadCategories() {
      try {
        const data = await getCategories();
        if (isActive) setCategories(data);
      } catch (err) {
        if (isActive) setError(err.message);
      }
    }
    loadCategories();
    // clean up function
    return () => {
      isActive = false;
    };
  }, []);

  // pattern Early return, stati anomali / intermedi gestiti prima del render principale ( chiamato happy path) -->importante inserirli dopo hook
  if (error) {
    return (
      <p role="alert" className="text-xs font-medium text-accent">
        Filtri non disponibili
      </p>
    );
  }

  if (categories.length === 0) return null;

  return (
    <select
      aria-label="Filtra per categoria"
      // null coalescing usato per traformare null in stringa vuota, che corrisponde a tutte le categorie
      value={selectedId ?? ""}
      //  il valore di un input o di una option è sempre stringa, quindi bisgona riconvertirla in null o in number*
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
