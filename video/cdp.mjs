// Minimal headless Chrome driver over the DevTools protocol (no dependencies).
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function open(width, height, port = 9335) {
  const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), "dq-chrome-" + port)}`, "--allow-file-access-from-files", "--hide-scrollbars", "about:blank"]);
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await wait(250);
    target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) pending.get(m.id)?.(m.result); };
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.value;
  return { send, run, close: () => { ws.close(); chrome.kill(); } };
}
