import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const root = process.cwd(), port = +process.argv[2] || 3017;
const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".pdf": "application/pdf", ".svg": "image/svg+xml" };
createServer(async (q, r) => {
  let p = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)); if (p.endsWith("/") || p === "\\") p = join(p, "index.html");
  try { const b = await readFile(join(root, p)); r.writeHead(200, { "content-type": T[extname(p)] || "application/octet-stream", "cache-control": "no-store" }); r.end(b); }
  catch { r.writeHead(404); r.end("no encontrado"); }
}).listen(port, () => console.log("http://localhost:" + port));
