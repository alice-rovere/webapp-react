const endpoint = import.meta.env.VITE_API_URL;

//creazione dell'helper per non ripetere controlli e risposta nelle chiamate
async function request(path, options = {}) {
  const response = await fetch(`${endpoint}${path}`, options);

  if (!response.ok) {
    throw new Error(`Errore HTTP: ${response.status}`);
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

export function getDiveSites(offset = 0, limit = 9) {
  return request(`/diveSites/?limit=${limit}&offset=${offset}`);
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
