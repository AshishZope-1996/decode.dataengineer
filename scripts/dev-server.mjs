import { spawnSync } from "node:child_process";
import { createReadStream, watch } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDirectory = path.join(root, "data");
const scanner = path.join(root, "scripts", "generate-manifest.mjs");
const port = Number(process.env.PORT || 4173);
const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".pdf", "application/pdf"],
  [".svg", "image/svg+xml"]
]);

function generateManifest() {
  const result = spawnSync(process.execPath, [scanner], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
  if (result.error) throw result.error;
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.status !== 0) throw new Error(`Manifest generation exited with status ${result.status}.`);
}

generateManifest();

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Invalid request path");
    return;
  }

  const relativePath = pathname.replace(/^[/\\]+/, "") || "index.html";
  const filePath = path.resolve(root, relativePath);
  const relative = path.relative(root, filePath);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const file = await stat(filePath);
    if (!file.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Length": file.size,
      "Content-Type": contentTypes.get(path.extname(filePath).toLowerCase()) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }

    const stream = createReadStream(filePath);
    stream.on("error", (error) => {
      console.error(`Could not read ${relativePath}:`, error);
      if (!response.headersSent) response.writeHead(500);
      response.end("Could not read file");
    });
    stream.pipe(response);
  } catch (error) {
    if (error.code === "ENOENT") {
      response.writeHead(404).end("Not found");
      return;
    }
    console.error(`Could not serve ${relativePath}:`, error);
    response.writeHead(500).end("Server error");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Decode Data Engineer: http://127.0.0.1:${port}`);
  console.log("Watching data/ for new, changed, and removed resources.");
});

let refreshTimer;
const dataWatcher = watch(dataDirectory, { recursive: true }, (eventType, filename) => {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    try {
      generateManifest();
      console.log(`Updated resource manifest after ${eventType}: ${filename || "data/"}`);
    } catch (error) {
      console.error("Could not update the resource manifest:", error);
    }
  }, 250);
});

function shutdown() {
  clearTimeout(refreshTimer);
  dataWatcher.close();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
