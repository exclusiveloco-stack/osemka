// Zapis postępów ucznia. Klucz ucznia (długi, tajny kod) nie jest przechowywany – tylko jego skrót SHA-256.
import { getStore } from "@netlify/blobs";

const APPS = ["polski", "matma"];
const MAX = 3_000_000;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
async function hash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("osemka:" + s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}

export default async (req) => {
  const url = new URL(req.url);
  let key, app, body = null;
  if (req.method === "GET") { key = url.searchParams.get("key"); app = url.searchParams.get("app"); }
  else if (req.method === "PUT") {
    body = await req.json().catch(() => null);
    if (!body) return json({ error: "bad-json" }, 400);
    key = body.key; app = body.app;
  } else return json({ error: "method" }, 405);
  if (!/^[a-z0-9-]{12,80}$/.test(key || "") || !APPS.includes(app)) return json({ error: "bad-key" }, 400);

  const store = getStore({ name: "osemka-progress", consistency: "strong" });
  const id = app + "/" + await hash(key);
  const cur = await store.get(id, { type: "json" });
  if (req.method === "GET") return json(cur || { empty: true });

  if (typeof body.data !== "string" || !body.data.length) return json({ error: "no-data" }, 400);
  if (body.data.length > MAX) return json({ error: "too-big" }, 413);
  try { JSON.parse(body.data); } catch (e) { return json({ error: "bad-data" }, 400); }
  const updated = Number(body.updated) || Date.now();
  if (cur && !body.force && cur.updated > updated) return json({ conflict: true, ...cur }, 409);
  const rec = { data: body.data, updated, saved: Date.now() };
  await store.setJSON(id, rec);
  return json({ ok: true, updated });
};

export const config = { path: "/api/sync" };
