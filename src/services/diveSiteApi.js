const endpoint = import.meta.env.VITE_API_URL;
export { endpoint };

export function getErrorMessage(error) {
  if (error?.isNetworkError) {
    return "Impossibile raggiungere il servizio. Controlla la connessione e riprova.";
  }
  if (error?.status === 400 || error?.status === 422) {
    return "La richiesta non è valida. Controlla i dati e riprova.";
  }
  if (error?.status === 401) {
    return "Accesso scaduto o non valido. Accedi di nuovo e riprova.";
  }
  if (error?.status === 403) {
    return "Non hai i permessi per eseguire questa operazione.";
  }
  if (error?.status === 404) {
    return "La risorsa richiesta non è stata trovata.";
  }
  return "Qualcosa è andato storto. Riprova più tardi.";
}

//creazione dell'helper per non ripetere controlli e risposta nelle chiamate
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${endpoint}${path}`, options);
  } catch {
    const error = new Error("Errore di rete");
    //etichetta inserita per distinguere errori di rete da altri tipi di errori
    error.isNetworkError = true;
    throw error;
  }

  if (!response.ok) {
    const error = new Error("Errore nella richiesta");
    error.status = response.status;
    throw error;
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
