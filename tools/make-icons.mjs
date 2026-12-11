// Regenerate the site icons from assets/sean-profile-mark.jpg using headless Chrome.
// No image libraries required. Usage: node tools/make-icons.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME_PATH || [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  join(homedir(), "Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].find(existsSync);
if (!chrome) throw new Error("Chrome/Chromium not found. Set CHROME_PATH.");

const mark = `data:image/jpeg;base64,${readFileSync(join(root, "assets/sean-profile-mark.jpg")).toString("base64")}`;
// The source is a 900px square whose teal disc is ~752px wide; scale so the disc fills the round mask.
const disc = (size) => `<div style="width:${size}px;height:${size}px;border-radius:50%;background:url('${mark}') 50% 49.6% / 120% 120% no-repeat"></div>`;
const targets = [
  { file: "assets/sean-icon-64.png", size: 64, transparent: true, html: (s) => disc(s) },
  { file: ".favicon-32.png", size: 32, transparent: true, html: (s) => disc(s) },
  { file: "assets/sean-apple-touch-icon.png", size: 180, transparent: false, html: (s) => `<div style="width:${s}px;height:${s}px;background:#090b0c;display:grid;place-items:center">${disc(Math.round(s * 0.86))}</div>` }
];

const port = await new Promise((resolve, reject) => {
  const server = createServer();
  server.once("error", reject);
  server.listen(0, "127.0.0.1", () => { const { port: p } = server.address(); server.close(() => resolve(p)); });
});
const profile = mkdtempSync(join(tmpdir(), "sean-icons-"));
const browser = spawn(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore", detached: true });

try {
  let version;
  for (let attempt = 0; attempt < 100 && !version; attempt += 1) {
    try { version = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json()); } catch { await new Promise((r) => setTimeout(r, 100)); }
  }
  if (!version) throw new Error("Chrome DevTools did not start");
  const page = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener("open", resolve, { once: true }); socket.addEventListener("error", reject, { once: true }); });
  let id = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const waiter = pending.get(message.id);
    if (!waiter) return;
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(message.error.message)); else waiter.resolve(message.result);
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => { id += 1; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params })); });

  await send("Page.enable");
  const { frameTree } = await send("Page.getFrameTree");
  for (const target of targets) {
    await send("Emulation.setDeviceMetricsOverride", { width: target.size, height: target.size, deviceScaleFactor: 1, mobile: false });
    await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: target.transparent ? 0 : 1 } });
    await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html: `<!doctype html><html><body style="margin:0;background:transparent">${target.html(target.size)}</body></html>` });
    await new Promise((r) => setTimeout(r, 400));
    const { data } = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: target.size, height: target.size, scale: 1 } });
    writeFileSync(join(root, target.file), Buffer.from(data, "base64"));
  }
  socket.close();

  // Wrap the 32px PNG in a single-image ICO container (PNG-in-ICO is valid for all current browsers).
  const png = readFileSync(join(root, ".favicon-32.png"));
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
  header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
  writeFileSync(join(root, "favicon.ico"), Buffer.concat([header, png]));
  rmSync(join(root, ".favicon-32.png"));
  console.log("Icons written: favicon.ico, assets/sean-icon-64.png, assets/sean-apple-touch-icon.png");
} finally {
  try { process.kill(-browser.pid, "SIGKILL"); } catch {}
  await new Promise((r) => setTimeout(r, 300));
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
