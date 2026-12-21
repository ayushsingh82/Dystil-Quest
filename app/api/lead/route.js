import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

// Saves company website requests to data/leads.jsonl so someone can follow up.
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const raw = String(body.url || "").trim().slice(0, 200);
  let url;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {}
  if (!url || !/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(url.hostname)) {
    return Response.json({ error: "Enter a website, like yourcompany.com." }, { status: 400 });
  }

  try {
    await mkdir(join(process.cwd(), "data"), { recursive: true });
    await appendFile(join(process.cwd(), "data", "leads.jsonl"), JSON.stringify({ url: url.origin, at: new Date().toISOString() }) + "\n");
  } catch {
    // Never promise a reply for a request that was not saved.
    return Response.json({ error: "We could not save that. Please try again later." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
