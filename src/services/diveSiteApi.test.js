import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

let server;
let api;

before(async () => {
  server = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
  });
  api = await server.ssrLoadModule("/src/services/diveSiteApi.js");
});

after(async () => {
  await server?.close();
});

test("HTTP errors use safe messages while preserving their status", async (t) => {
  const cases = [
    [400, "La richiesta non è valida. Controlla i dati e riprova."],
    [401, "Accesso scaduto o non valido. Accedi di nuovo e riprova."],
    [403, "Non hai i permessi per eseguire questa operazione."],
    [404, "La risorsa richiesta non è stata trovata."],
    [422, "La richiesta non è valida. Controlla i dati e riprova."],
    [500, "Qualcosa è andato storto. Riprova più tardi."],
  ];

  for (const [status, message] of cases) {
    await t.test(`status ${status}`, async (t) => {
      t.mock.method(globalThis, "fetch", async () =>
        new Response(JSON.stringify({ message: "Dettagli interni del server" }), {
          status,
        }),
      );
      await assert.rejects(api.getDiveSiteById(1), (error) => {
        assert.equal(error.status, status);
        assert.equal(api.getErrorMessage(error), message);
        return true;
      });
    });
  }
});

test("network and unexpected errors do not expose technical details", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Dettagli tecnici della rete");
  });
  await assert.rejects(api.getCategories(), (error) => {
    assert.equal(
      api.getErrorMessage(error),
      "Impossibile raggiungere il servizio. Controlla la connessione e riprova.",
    );
    return true;
  });
  assert.equal(
    api.getErrorMessage(new Error("Dettagli tecnici imprevisti")),
    "Qualcosa è andato storto. Riprova più tardi.",
  );
});

test("successful JSON and empty responses keep their existing behavior", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    new Response(JSON.stringify([{ id: 1 }]), { status: 200 }),
  );
  assert.deepEqual(await api.getCategories(), [{ id: 1 }]);

  fetchMock.mock.mockImplementation(async () => new Response(null, { status: 204 }));
  assert.equal(await api.deleteDiveSite(1, "token"), null);
});
