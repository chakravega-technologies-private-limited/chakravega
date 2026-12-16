/**
 * Renders scripts/og-image.html to public/og-image.png (exactly 1200x630) using
 * a local Chrome/Chromium/Edge installation driven over the DevTools protocol.
 * No npm dependencies: needs Node >= 22 (global WebSocket) and a browser binary.
 *
 * Usage:  npm run og:image
 * Set CHROME_PATH to point at a specific browser binary if auto-detection fails.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const WIDTH = 1200;
const HEIGHT = 630;

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const source = resolve(here, "og-image.html");
const target = resolve(root, "public", "og-image.png");

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/microsoft-edge",
].filter(Boolean);

const browser = candidates.find((candidate) => existsSync(candidate));
if (!browser) {
  console.error("No Chrome/Chromium/Edge binary found. Set CHROME_PATH and retry.");
  process.exit(1);
}
if (typeof WebSocket === "undefined") {
  console.error("Node 22 or newer is required (global WebSocket).");
  process.exit(1);
}

const freePort = () =>
  new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolvePort(port));
    });
  });

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const port = await freePort();
const profile = mkdtempSync(join(tmpdir(), "chakravega-og-"));
const child = spawn(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--mute-audio",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

let wsUrl = "";
for (let attempt = 0; attempt < 100 && !wsUrl; attempt += 1) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/json/list`);
    const targets = await response.json();
    wsUrl = targets.find((entry) => entry.type === "page")?.webSocketDebuggerUrl ?? "";
  } catch {
    /* browser not ready yet */
  }
  if (!wsUrl) await sleep(150);
}

if (!wsUrl) {
  child.kill();
  console.error("Could not connect to the browser DevTools endpoint.");
  process.exit(1);
}

const socket = new WebSocket(wsUrl);
await new Promise((open, fail) => {
  socket.addEventListener("open", open, { once: true });
  socket.addEventListener("error", () => fail(new Error("WebSocket error")), { once: true });
});

let nextId = 1;
const pending = new Map();
const listeners = new Map();

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolveCall, rejectCall } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) rejectCall(new Error(message.error.message));
    else resolveCall(message.result);
    return;
  }
  if (message.method && listeners.has(message.method)) {
    listeners.get(message.method).forEach((handler) => handler(message.params));
  }
});

const send = (method, params = {}) =>
  new Promise((resolveCall, rejectCall) => {
    const id = nextId++;
    pending.set(id, { resolveCall, rejectCall });
    socket.send(JSON.stringify({ id, method, params }));
  });

const waitFor = (method) =>
  new Promise((done) => {
    const handler = (params) => {
      listeners.set(
        method,
        (listeners.get(method) ?? []).filter((entry) => entry !== handler)
      );
      done(params);
    };
    listeners.set(method, [...(listeners.get(method) ?? []), handler]);
  });

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: 1,
    mobile: false,
  });

  const loaded = waitFor("Page.loadEventFired");
  await send("Page.navigate", { url: pathToFileURL(source).toString() });
  await loaded;

  // Give webfonts (Inter / Inter Tight from Google Fonts) time to settle.
  await send("Runtime.evaluate", {
    expression: "document.fonts.ready.then(() => true)",
    awaitPromise: true,
  });
  await sleep(300);

  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
  });

  const png = Buffer.from(shot.data, "base64");
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== WIDTH || height !== HEIGHT) {
    throw new Error(`Unexpected image size ${width}x${height}; expected ${WIDTH}x${HEIGHT}.`);
  }

  writeFileSync(target, png);
  console.log(`public/og-image.png written (${width}x${height}, ${png.length} bytes)`);
} finally {
  socket.close();
  child.kill();
  await sleep(200);
  rmSync(profile, { recursive: true, force: true });
}
