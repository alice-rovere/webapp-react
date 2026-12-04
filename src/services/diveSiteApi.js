const endpoint = import.meta.env.VITE_API_URL;

//creazione dell'helper per non ripetere controlli e risposta nelle chiamate
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${endpoint}${path}`, options);
  } catch {
    throw new Error(
      "Impossibile contattare il server. Verifica che il backend sia attivo.",
    );
  }

  if (!response.ok) {
    let message = `Errore HTTP: ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message || errorBody?.error) {
        message = errorBody.message || errorBody.error;
      }
    } catch {
      // Il body non è JSON valido: manteniamo il messaggio HTTP di fallback
    }
    const err = new Error(message);
    err.status = response.status;
    throw err;
  }
  if (response.status === 204) return null;
  return response.json();
}
export function getCategories() {
  return request("/categories");
}

export function getCertificationLevels() {
  return request("/certificationLevels");
}

export function getDiveSites(offset = 0, limit = 9, categoryId) {
  let url = `/diveSites/?limit=${limit}&offset=${offset}`;
  // aggiungo il filtro solo se è stato scelto (null/undefined = "Tutte")
  if (categoryId) {
    url += `&categoryId=${categoryId}`;
  }
  return request(url);
}
export function getDiveSiteById(id) {
  return request(`/diveSites/${id}`);
}

export function createDiveSite(data) {
  return request("/diveSites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateDiveSite(id, data) {
  return request(`/diveSites/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteDiveSite(id) {
  return request(`/diveSites/${id}`, {
    method: "DELETE",
  });
}
