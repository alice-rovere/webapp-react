const endpoint = import.meta.env.VITE_API_URL;
export { endpoint };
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
  // intercettare eventuali errori HTTP e costruire un messaggio appropriato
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
  // Se la risposta è 204 No Content, ritorniamo null invece di tentare di fare il parsing del JSON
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

export function createDiveSite(data, token) {
  const formData = new FormData();
  for (const key in data) {
    if (data[key] !== null) {
      formData.append(key, data[key]);
    }
  }
  return request("/diveSites", {
    method: "POST",
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function updateDiveSite(id, data, token) {
  // Creazione del FormData per l'update del dive site
  const formData = new FormData();
  // Itero su tutte le chiavi dell'oggetto data
  for (const key in data) {
    // Aggiungo solo i campi non nulli al FormData
    if (data[key] !== null) {
      // Aggiungo il campo al FormData, sia text che file
      formData.append(key, data[key]);
    }
  }
  return request(`/diveSites/${id}`, {
    method: "PATCH",
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function deleteDiveSite(id, token) {
  return request(`/diveSites/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
